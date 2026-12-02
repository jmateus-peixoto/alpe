import { DateTime, IANAZone } from 'luxon';

export function validSchedule(time,zone){
  return typeof time==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time)
    && typeof zone==='string' && zone.length<=100 && IANAZone.isValidZone(zone);
}

export function nextReminder(now,time,zone,lastDay=''){
  const local=DateTime.fromMillis(now,{zone});
  const [hour,minute]=time.split(':').map(Number);
  let day=local.startOf('day');
  // Only one delivery per local date, including a repeated hour in autumn.
  for(;;day=day.plus({days:1})){
    const target=day.set({hour,minute}).getPossibleOffsets().sort((a,b)=>a-b)[0];
    if(target>now && target.toISODate()!==lastDay)return target.toMillis();
  }
}

export function pushEndpoint(value){
  if(typeof value!=='string' || value.length>4096)return null;
  try{
    const u=new URL(value);
    const allowed=['fcm.googleapis.com','web.push.apple.com','updates.push.services.mozilla.com'];
    if(u.protocol!=='https:' || u.port || u.username || u.password || u.hash || u.pathname==='/')return null;
    if(!allowed.includes(u.hostname) && !u.hostname.endsWith('.push.apple.com') && !u.hostname.endsWith('.notify.windows.com'))return null;
    return u.href;
  }catch{return null;}
}

function base64url(bytes){
  return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}

export async function makeIdentity(){
  const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
  return {publicKey:base64url(await crypto.subtle.exportKey('raw',pair.publicKey)),privateKey:await crypto.subtle.exportKey('jwk',pair.privateKey)};
}

export async function vapidAuthorization(identity,audience,subject,now){
  const encode=obj=>base64url(new TextEncoder().encode(JSON.stringify(obj)));
  const claims=encode({typ:'JWT',alg:'ES256'})+'.'+encode({aud:audience,sub:subject,exp:Math.floor(now/1000)+43200});
  const key=await crypto.subtle.importKey('jwk',identity.privateKey,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const signature=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,new TextEncoder().encode(claims));
  return 'vapid t='+claims+'.'+base64url(signature)+', k='+identity.publicKey;
}
