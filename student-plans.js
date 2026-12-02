// A student's exercise list can diverge from a library workout while its assignment,
// expiry and completion history continue to use the original workout ID.
function assignedPlan(workout, studentId) {
  if(!workout)return workout;
  const student=studentBy(studentId),exercises=student?.planExercises?.[workout.id],permissions=student?.planPermissions?.[workout.id];
  return exercises || permissions ? {...workout,...permissions,exercises:exercises ?? workout.exercises}:workout;
}

function studentPlansPanel(student) {
  const assigned=data.workouts.filter(workout=>workout.students.includes(student.id));
  return `<div class="individual-plans">
    ${assigned.map(workout=>`<div class="individual-plan-row"><div><strong>${esc(workout.name)}</strong>
       <small>${assignedPlan(workout,student.id).exercises.length} exercícios · ${student.planExercises?.[workout.id]?'Personalizado':'Modelo da biblioteca'}</small></div>
       <button type="button" class="outline-btn" data-personalize-plan="${esc(workout.id)}">Editar exercícios</button></div>`).join('')||'<p>Nenhum treino atribuído.</p>'}
  </div>`;
}

function openStudentPlans(student) {
  const freeDays=weekDays.filter(([day])=>getStudentSchedule(student.id)[day]==='rest');
  const available=data.workouts.filter(w=>!w.students.includes(student.id));
  showModal(`<div class="modal-head"><h2>Treinos de ${esc(student.name)}</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div>
    ${studentPlansPanel(student)}
    ${freeDays.length>1 && available.length?`<form id="assign-individual-plan"><div class="field"><label for="individual-plan">Treino da biblioteca</label>
    <select id="individual-plan" name="workout" required><option value="">Escolha um treino</option>${available.map(w=>`<option value="${esc(w.id)}">${esc(w.name)}</option>`).join('')}</select></div>
    <div class="field"><label for="individual-day">Dia da semana</label><select id="individual-day" name="day">${freeDays.map(([day,label])=>`<option value="${day}">${label}</option>`).join('')}</select></div>
    <button class="primary-btn">Atribuir treino</button></form>`:`<p>${available.length?'A agenda já tem seis treinos.':'Todos os treinos da biblioteca já estão atribuídos.'}</p>`}`);
  const modal=document.querySelector('.modal');
  modal.querySelectorAll('[data-personalize-plan]').forEach(button=>button.onclick=()=>{
    closeModal();openWorkoutEditor(button.dataset.personalizePlan,student.id);
  });
  modal.querySelector('form')?.addEventListener('submit',event=>{
    event.preventDefault();
    const form=event.currentTarget,workout=workoutBy(form.elements.workout.value),day=form.elements.day.value;
    const schedule=getStudentSchedule(student.id);
    if(!workout || workout.students.includes(student.id) || schedule[day]!=='rest' || Object.values(schedule).filter(id=>id==='rest').length<=1)return;
    schedule[day]=workout.id;workout.students.push(student.id);
    student.workout=data.workouts.filter(w=>w.students.includes(student.id)).map(w=>w.name).join(' · ');
    save();closeModal();render();openStudentPlans(student);toast('Treino atribuído');
  });
}

function expiredStudentPlans(student) {
  return data.workouts.filter(w=>w.students.includes(student.id) && workoutExpiryInfo(w,student.id).expired);
}

function studentExpiryPanel(student) {
  const expired=expiredStudentPlans(student);
  if(!expired.length)return '';
  const message=`Olá, ${data.brand.coach || 'personal'}! Aqui é ${student.name}. Minha ficha venceu: ${expired.map(w=>w.name).join(', ')}. Pode revisar meu treino?`;
  return `<section class="panel care-card student-expiry"><h3>${expired.length===1?'Sua ficha venceu':'Suas fichas venceram'}</h3>
    <p>${expired.map(w=>esc(w.name)).join(' · ')}</p><p>Você pode continuar treinando enquanto aguarda a revisão.</p>
    ${whatsappExport(message,'Avisar o personal pelo WhatsApp')}</section>`;
}

let notifyingStudent=false;
function wireStudentExpiry(student) {
  if(signedInAs!==student.id)return;
  const button=root.querySelector('[data-student-notices]');
  if(button)button.onclick=async()=>{
    if(student.expiryNotices){student.expiryNotices=false;save();render();return;}
    try{
      if(await Notification.requestPermission()!=='granted'){toast('Permita notificações neste aparelho para receber os avisos.');return;}
      student.expiryNotices=true;save();render();
    }catch{toast('As notificações não estão disponíveis neste navegador.');}
  };
  if(student.expiryNotices && window.Notification?.permission==='granted')notifyStudentExpiry(student);
}
async function notifyStudentExpiry(student) {
  const expired=expiredStudentPlans(student);
  const signature=JSON.stringify(expired.map(w=>[w.id,w.renewals?.[student.id] || (w.expiryMode==='date'?w.expiryDate:w.maxSessions)]).sort());
  if(notifyingStudent || signature===student.lastExpiryNotice)return;
  if(!expired.length){if(student.lastExpiryNotice){delete student.lastExpiryNotice;save();}return;}
  notifyingStudent=true;
  try{
    const registration=await navigator.serviceWorker.ready;
    if(signedInAs!==student.id||!student.expiryNotices)return;
    await registration.showNotification('Alpe · Ficha vencida',{body:'Abra seus treinos para revisar a ficha e avisar o personal.',tag:'alpe-student-expiry',icon:new URL('Assets/Alpe-192.png',document.baseURI).href});
    student.lastExpiryNotice=signature;save();
  }catch{toast('O aviso de vencimento está disponível no aplicativo.');}
  finally{notifyingStudent=false;}
}
navigator.serviceWorker?.addEventListener('message',event=>{
  if(event.data?.type==='open-student-expiry' && signedInAs && signedInAs!=='coach')setStudentTab('Treinos');
});


let expiryCheckDay=new Date().toDateString();
function refreshExpiryOnReturn() {
  const day=new Date().toDateString();
  if(document.hidden || day===expiryCheckDay || !signedInAs || document.querySelector('dialog[open],.modal-backdrop'))return;
  if(data.studentMode || data.page==='Visão geral'){expiryCheckDay=day;render();}
}
document.addEventListener('visibilitychange',refreshExpiryOnReturn);
window.addEventListener('pageshow',refreshExpiryOnReturn);
