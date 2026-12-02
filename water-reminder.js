function waterReminderControls(student){
  if(signedInAs!==student.id)return '';
  return `<form class="water-reminder" data-water-form><h4>Lembrete de água</h4>
    <label for="water-time">Horário diário neste aparelho</label>
    <input type="time" id="water-time" name="time" value="14:00" required disabled>
    <p data-water-status role="status">Verificando disponibilidade…</p>
    <div class="intake-actions"><button type="submit" class="primary-btn" disabled>Ativar lembrete</button>
    <button type="button" class="outline-btn" data-water-disable hidden>Desativar</button></div></form>`;
}

async function wireWaterReminder(){
  const form=root.querySelector('[data-water-form]');
  if(!form)return;
  if(new URL(location.href).searchParams.has('water-reminder')){
    const url=new URL(location.href);url.searchParams.delete('water-reminder');
    history.replaceState(history.state,'',url);form.scrollIntoView({block:'center'});
  }
  const field=form.elements.time,button=form.querySelector('[type=submit]'),disable=form.querySelector('[data-water-disable]'),status=form.querySelector('[data-water-status]');
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
  if(!window.isSecureContext || !('Notification' in window) || !('PushManager' in window) || !navigator.serviceWorker){
    status.textContent='Este navegador não oferece notificações aqui. No iPhone, use iOS 16.4 ou posterior e abra o app pela Tela de Início.';
    return;
  }
  let registration,key,publicKey,settings={enabled:false},subscription;
  function paint(message){
    if(!form.isConnected)return;
    disable.hidden=!settings.enabled;disable.disabled=false;
    const blocked=Notification.permission==='denied';
    field.disabled=button.disabled=blocked;
    button.textContent=settings.enabled && subscription?'Salvar horário':'Ativar lembrete';
    if(settings.enabled)field.value=settings.time;
    const active=settings.enabled && subscription && Notification.permission==='granted';
    status.textContent=message || (blocked?'Notificações bloqueadas. Você pode permiti-las nas configurações do aparelho.'
      :active?`Ativo todos os dias às ${settings.time} (${settings.zone}).`
      :settings.enabled?'Ative novamente as notificações neste aparelho.':`Uma notificação por dia, no fuso ${zone}.`);
  }
  function busy(){button.disabled=disable.disabled=field.disabled=true;}
  try{
    [registration,key,{publicKey}]=await Promise.all([navigator.serviceWorker.ready,waterInstallationKey(true),waterRequest(document.baseURI,{publicKey:true})]);
    [settings,subscription]=await Promise.all([waterRequest(registration.scope,{key}),registration.pushManager.getSubscription()]);
    if(settings.enabled && subscription && Notification.permission==='granted'){
      await waterRequest(registration.scope,{method:'PATCH',key,body:{endpoint:subscription.endpoint}});
    }
    paint();
  }catch{status.textContent=navigator.onLine?'Agendamento indisponível. Verifique se o serviço de lembretes está publicado.':'Conecte-se à internet para consultar ou alterar o lembrete.';return;}
  form.onsubmit=async event=>{
    event.preventDefault();const time=field.value;busy();
    try{
      // Ask on the student's tap; iOS requires a user gesture.
      const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();
      if(permission!=='granted'){paint(permission==='default'?'Para ativar, permita as notificações quando o aparelho perguntar.':undefined);return;}
      const applicationServerKey=waterApplicationKey(publicKey);
      subscription=await registration.pushManager.getSubscription();
      if(subscription?.options.applicationServerKey && new Uint8Array(subscription.options.applicationServerKey).some((byte,i)=>byte!==applicationServerKey[i])){
        await subscription.unsubscribe();subscription=null;
      }
      subscription ||= await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey});
      settings=await waterRequest(registration.scope,{method:'PUT',key,body:{time,zone,endpoint:subscription.endpoint}});
      paint();
    }catch{paint('Não foi possível confirmar o lembrete. Verifique a conexão e tente novamente.');field.value=time;}
  };
  disable.onclick=async()=>{
    busy();
    try{
      settings=await waterRequest(registration.scope,{method:'DELETE',key});
      paint('Lembrete desativado neste aparelho.');
    }catch{paint('Não foi possível confirmar a desativação. Verifique a conexão e tente novamente.');}
  };
}

navigator.serviceWorker?.addEventListener('message',event=>{
  if(event.data?.type!=='open-water-reminder')return;
  const url=new URL(location.href);url.searchParams.set('water-reminder','1');history.replaceState(history.state,'',url);
  if(signedInAs && signedInAs!=='coach'){data.studentTab='Perfil';save();render();}
});
