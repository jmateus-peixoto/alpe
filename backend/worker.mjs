import { DurableObject } from 'cloudflare:workers';
import { DateTime } from 'luxon';
import { validSchedule,nextReminder,pushEndpoint,makeIdentity,vapidAuthorization } from './schedule.mjs';

const path='/api/water-reminder',windowMs=15*60_000;
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
const identity=env=>env.PUSH_IDENTITY.getByName('web-push-identity');

export class PushIdentity extends DurableObject {
  constructor(ctx,env){
    super(ctx,env);
    ctx.blockConcurrencyWhile(async()=>{
      this.keys=await ctx.storage.get('vapid');
      if(!this.keys){this.keys=await makeIdentity();await ctx.storage.put('vapid',this.keys);}
    });
  }
  getKey(){return this.keys.publicKey;}
  authorize(origin){return vapidAuthorization(this.keys,origin,this.env.VAPID_SUBJECT,Date.now());}
}

export class WaterReminder extends DurableObject {
  async status(){
    const entry=await this.ctx.storage.get('reminder');
    return entry?{enabled:true,time:entry.time,zone:entry.zone}:{enabled:false};
  }
  async configure({time,zone,endpoint}){
    const store=this.ctx.storage;
    return store.transaction(async tx=>{
      const prior=await tx.get('reminder');
      if(prior?.time===time && prior.zone===zone && prior.endpoint===endpoint)return {enabled:true,time,zone};
      const lastDay=await tx.get('lastDay');
      const due=nextReminder(Date.now(),time,zone,lastDay);
      await tx.put('reminder',{time,zone,endpoint,due,revision:crypto.randomUUID()});
      await tx.setAlarm(due);
      return {enabled:true,time,zone};
    });
  }
  async replaceEndpoint(oldEndpoint,newEndpoint){
    await this.ctx.storage.transaction(async tx=>{
      const entry=await tx.get('reminder');
      if(entry && entry.endpoint!==newEndpoint && (!oldEndpoint || entry.endpoint===oldEndpoint)){
        await tx.put('reminder',{...entry,endpoint:newEndpoint,revision:crypto.randomUUID()});
      }
    });
  }
  async disable(){
    await this.ctx.storage.transaction(async tx=>{await tx.delete('reminder');await tx.deleteAlarm();});
    return {enabled:false};
  }
  async alarm(){
    const store=this.ctx.storage,entry=await store.get('reminder');
    if(!entry)return;
    const now=Date.now();
    if(now<entry.due){await store.setAlarm(entry.due);return;}
    let delivered=false,expired=false,retryAfter=0;
    if(now-entry.due<windowMs){
      try{
        const auth=await identity(this.env).authorize(new URL(entry.endpoint).origin);
        // The reminder has fixed text in the service worker. No personal payload is transmitted.
        const res=await fetch(entry.endpoint,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(8000),
          headers:{Authorization:auth,TTL:String(Math.max(1,Math.floor((windowMs-now+entry.due)/1000))),Topic:'alpe-water',Urgency:'normal'},body:''});
        delivered=res.ok;
        expired=res.status===410 || res.status===404;
        if(res.status===429 || res.status>=500){
          const value=res.headers.get('Retry-After');
          retryAfter=value && !/^\d+$/.test(value)?Date.parse(value)-now:Number(value)*1000;
          retryAfter=Math.max(60_000,retryAfter || 0);
        }
      }catch{retryAfter=60_000;}
    }
    await store.transaction(async tx=>{
      const latest=await tx.get('reminder');
      if(latest?.revision!==entry.revision)return;
      if(expired){await tx.delete('reminder');await tx.deleteAlarm();return;}
      const day=DateTime.fromMillis(entry.due,{zone:entry.zone}).toISODate();
      if(delivered)await tx.put('lastDay',day);
      const retryAt=Date.now()+retryAfter;
      if(retryAfter && retryAt<entry.due+windowMs){await tx.setAlarm(retryAt);return;}
      const due=nextReminder(Date.now(),entry.time,entry.zone,day);
      await tx.put('reminder',{...entry,due});await tx.setAlarm(due);
    });
  }
}

export default {
  async fetch(request,env){
    const url=new URL(request.url);
    if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(request);
    if(url.pathname===path+'/key' && request.method==='GET')return json({publicKey:await identity(env).getKey()});
    if(url.pathname!==path)return json({error:'not_found'},404);
    if(request.headers.has('Origin') && request.headers.get('Origin')!==url.origin)return json({error:'origin'},403);
    const token=request.headers.get('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
    if(!token)return json({error:'installation_required'},401);
    const reminder=env.REMINDERS.getByName(token);
    if(request.method==='GET')return json(await reminder.status());
    if(request.method==='DELETE')return json(await reminder.disable());
    if(!['PUT','PATCH'].includes(request.method))return json({error:'method'},405);
    if(request.headers.get('Content-Type')?.split(';')[0]!=='application/json')return json({error:'json_required'},415);
    const length=Number(request.headers.get('Content-Length'));
    if(length>12000)return json({error:'invalid_length'},413);
    let body;
    try{
      let input='';
      for await(const chunk of request.body.pipeThrough(new TextDecoderStream())){
        input+=chunk;if(input.length>12000)return json({error:'invalid_length'},413);
      }
      body=JSON.parse(input);
    }catch{return json({error:'invalid_json'},400);}
    const endpoint=pushEndpoint(body?.endpoint);
    if(!endpoint)return json({error:'invalid_push_endpoint'},400);
    if(request.method==='PATCH'){
      const old=pushEndpoint(body.oldEndpoint);
      if(body.oldEndpoint && !old)return json({error:'invalid_old_endpoint'},400);
      await reminder.replaceEndpoint(old,endpoint);return json({updated:true});
    }
    if(!validSchedule(body.time,body.zone))return json({error:'invalid_schedule'},400);
    return json(await reminder.configure({endpoint,time:body.time,zone:body.zone}));
  }
};
