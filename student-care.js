// The prototype shares these records between the two views in the same browser.
const intakeQuestions = [
  ['goal','O que você quer alcançar com os treinos?'],
  ['routine','Como é sua rotina de atividade física?'],
  ['availability','Quais dias e horários funcionam para você?'],
  ['limitations','Tem alguma dor, lesão ou restrição para o exercício?'],
  ['guidance','Há alguma orientação de saúde que seu personal precisa conhecer?']
];

function whatsappExport(text, label) {
  return `<a class="outline-btn export-link" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(text)}">${icon('share-2','button-icon')}${esc(label)}</a>`;
}

function shareWorkout(workout, student) {
  const lines = [workout.name, workout.level, `Duração estimada pelo personal: ${workout.duration} min`];
  workout.exercises.forEach((base,index) => {
    const exercise = student ? studentExercise(student.id,workout.id,base) : base;
    const prescription = exercise.setCount || exercise.repCount ? exercisePrescription(exercise) : exercise.sets || exercisePrescription(exercise);
    lines.push(`${index+1}. ${exercise.name} · ${prescription} · descanso de ${plannedRestSeconds(exercise)} s`);
    if (exercise.pausedForReview) lines.push('Pausado para revisão pelo personal.');
    if (exercise.coachAdjustment) lines.push(exercise.coachAdjustment);
  });
  return whatsappExport(lines.join('\n'),'Exportar treino para WhatsApp');
}

function intakeForm(student) {
  const answers = student.intake || {};
  const fields = intakeQuestions.map(([key,label],i)=>`<div class="field"><label for="intake-${key}">${label}</label>
    <textarea id="intake-${key}" name="${key}" maxlength="1000" ${i===0?'required':''}>${esc(answers[key] ?? (i===0?student.goal || '':''))}</textarea></div>`);
  return `<form class="intake-form" data-intake-form>${fields.join('')}
    <div class="field"><label for="intake-weight">Peso atual em kg (opcional)</label>
    <input id="intake-weight" name="weight" type="number" inputmode="decimal" min="1" max="600" step="0.1" value="${esc(answers.weight||'')}"></div>
    <button class="primary-btn">Salvar anamnese</button></form>`;
}

function wireIntake(form,student) {
  form.onsubmit = event => {
    event.preventDefault();
    const answers = Object.fromEntries(new FormData(form));
    if (!answers.goal.trim()) { form.elements.goal.focus(); return; }
    student.intake = {...answers,updated:localDateKey()};
    save(); closeModal(); render(); toast('Anamnese salva');
  };
}

function firstIntake(student) {
  root.innerHTML = `<main class="intake-welcome panel"><div class="brand">${brandMark(studentTheme(student.id))}</div>
  <h1>Sua anamnese</h1><p>Conte ao seu personal sobre sua rotina antes de começar. Você pode rever as respostas no seu perfil.</p>
  ${intakeForm(student)}<button class="text-link" data-leave-intake>Sair da conta</button></main>`;
  wireIntake(root.querySelector('[data-intake-form]'),student);
  root.querySelector('[data-leave-intake]').onclick = signOut;
}

function intakeCard(student, editable=false) {
  const answers = student.intake;
  const rows = [...intakeQuestions,['weight','Peso em kg']];
  if (!answers) return `<section class="panel care-card"><h3>Anamnese</h3><p>Aguardando o primeiro acesso do aluno.</p></section>`;
  const text = ['Anamnese · '+student.name,...rows.filter(([key])=>answers[key]).map(([key,label])=>label+' — '+answers[key])];
  return `<details class="panel care-card"><summary>Anamnese · ${formatDate(answers.updated)}</summary><dl>
   ${rows.map(([key,label])=>`<dt>${label}</dt><dd>${esc(answers[key]||'Sem resposta')}</dd>`).join('')}</dl>
   ${editable?'<button class="outline-btn" data-edit-intake>Editar respostas</button>':''}
   ${whatsappExport(text.join('\n'),'Compartilhar anamnese no WhatsApp')}</details>`;
}

function hydrationCard(student) {
  const weights = (data.tracking[student.id] || []).filter(record=>Number(record.weight)>0);
  if (Number(student.intake?.weight)>0) weights.unshift({weight:student.intake.weight,date:student.intake.updated});
  const latest = weights.sort((a,b)=>b.date.localeCompare(a.date)).at(0);
  const liters = latest ? (Number(latest.weight)*0.035).toLocaleString('pt-BR',{maximumFractionDigits:2}) : '';
  return `<section class="panel care-card"><h3>Água por dia</h3>${latest?
   `<strong>${liters} L</strong><p>Estimativa para adultos saudáveis · ${Number(latest.weight).toLocaleString('pt-BR')} kg × 35 mL. O calor e o exercício podem alterar a necessidade. Se tiver restrição de líquidos, siga a orientação do seu profissional de saúde.</p>`:
   '<p>Informe seu peso na anamnese para ver a estimativa.</p>'}</section>`;
}

function resumeCards(student) {
  return Object.entries(data.trainingSessions?.[student.id] || {}).map(([id,session])=>{
    const workout=assignedPlan(workoutBy(id),student.id);
    if (!workout?.students.includes(student.id) || !workout.exercises.length) return '';
    return `<section class="panel care-card"><h3>Treino em andamento</h3><p>${esc(workout.name)} · exercício ${Math.min(session.index+1,workout.exercises.length)} de ${workout.exercises.length}</p><button class="primary-btn" data-student-workout="${esc(id)}">Continuar treino</button></section>`;
  }).join('');
}

function expiryPanel() {
  const alerts=[];
  for (const workout of data.workouts) for (const id of workout.students) {
    const student=studentBy(id), expiry=workoutExpiryInfo(workout,id);
    if (!student || student.status==='Inativo' || !(expiry.soon || expiry.expired)) continue;
    alerts.push(`<article class="expiry-row"><div><strong>${esc(student.name)}</strong><p>${esc(workout.name)} · ${esc(expiry.label)}</p></div>
      <button class="outline-btn" data-renew="${esc(workout.id)}" data-for-student="${esc(id)}">Renovar ficha</button>
      <button class="outline-btn" data-reassign="${esc(workout.id)}" data-for-student="${esc(id)}">Atribuir outro treino</button></article>`);
  }
  return `<section class="panel care-card"><h2>Fichas a renovar</h2>${alerts.join('')||'<p>Nenhuma ficha vencida ou próxima do vencimento.</p>'}
    ${'Notification' in window && 'serviceWorker' in navigator?`<button class="text-link" data-expiry-notices>${data.expiryNotices?'Desativar':'Ativar'} avisos neste aparelho</button><small>Verificados ao abrir o painel do personal.</small>`:''}</section>`;
}

function manageExpiry(student,workout,replace) {
  const schedule=getStudentSchedule(student.id);
  const available=data.workouts.filter(w=>!w.students.includes(student.id));
  const sessions=workout.expiryMode==='sessions';
  const baseDate=workout.renewals?.[student.id]?.date || workout.expiryDate || localDateKey();
  const nextDate=new Date(Math.max(Date.now(),new Date(baseDate+'T12:00:00').getTime()));
  nextDate.setDate(nextDate.getDate()+30);
  const field=replace?`<label for="renew-value">Treino da biblioteca</label><select id="renew-value" name="value" required><option value="">Selecione</option>${available.map(w=>`<option value="${esc(w.id)}">${esc(w.name)}</option>`).join('')}</select>`:
    sessions?`<label for="renew-value">Sessões adicionais</label><input id="renew-value" type="number" name="value" min="1" step="1" value="${Number(workout.maxSessions)||1}" required>`:
    `<label for="renew-value">Nova data de validade</label><input id="renew-value" name="value" type="date" min="${localDateKey()}" value="${localDateKey(nextDate)}" required>`;
  showModal(`<div class="modal-head"><h2>${replace?'Atribuir outro treino':'Renovar ficha'}</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div><p>${esc(student.name)} · ${esc(workout.name)}</p>
    <form id="manage-expiry"><div class="field">${field}</div>${replace&&!available.length?'<p>Crie um treino na biblioteca para poder atribuí-lo.</p>':''}<button class="primary-btn" ${replace&&!available.length?'disabled':''}>Salvar</button></form>`);
  document.querySelector('#manage-expiry').onsubmit=event=>{
    event.preventDefault(); const value=event.currentTarget.elements.value.value;
    if (replace) {
      const next=available.find(w=>w.id===value); if(!next)return;
      for (const day of Object.keys(schedule)) if(schedule[day]===workout.id)schedule[day]=next.id;
      workout.students=workout.students.filter(id=>id!==student.id); next.students.push(student.id);
      student.workout=data.workouts.filter(w=>w.students.includes(student.id)).map(w=>w.name).join(' · ');
      if(workout.renewals)delete workout.renewals[student.id];
    } else {
      workout.renewals ||= {};
      workout.renewals[student.id]=sessions?{limit:Math.max(completedWorkoutSessions(student.id,workout.id),workout.renewals[student.id]?.limit||Number(workout.maxSessions))+Number(value)}:{date:value};
    }
    save(); closeModal(); render(); toast(replace?'Treino atribuído':'Ficha renovada');
  };
}

const installedDisplay = matchMedia('(display-mode: standalone)');
function preventInstalledZoom(event) {
  if ((installedDisplay.matches || navigator.standalone) && (event.type === 'gesturestart' || event.touches.length > 1)) event.preventDefault();
}
document.addEventListener('gesturestart',preventInstalledZoom,{passive:false});
document.addEventListener('touchmove',preventInstalledZoom,{passive:false});

let notifyingExpiry=false;
function wireExpiryNotices() {
  const button=root.querySelector('[data-expiry-notices]');
  if(!button)return;
  button.onclick=async()=>{
    if(data.expiryNotices){data.expiryNotices=false;save();render();return;}
    try {
      if(await Notification.requestPermission()!=='granted'){toast('As notificações precisam de permissão neste aparelho.');return;}
      data.expiryNotices=true;save();render();
    } catch {toast('Este navegador não permitiu ativar as notificações.');}
  };
  if(data.expiryNotices && Notification.permission==='granted')notifyExpiringPlans();
}
async function notifyExpiringPlans() {
  const rows=[...root.querySelectorAll('[data-renew]')];
  const signature=JSON.stringify(rows.map(b=>[b.dataset.renew,b.dataset.forStudent,b.closest('article').querySelector('p').textContent]).sort());
  if(notifyingExpiry || data.lastExpiryNotice===signature)return;
  if(!rows.length){data.lastExpiryNotice=signature;save();return;}
  notifyingExpiry=true;
  try {
    const registration=await navigator.serviceWorker.getRegistration();
    if(!registration || signedInAs!=='coach' || data.studentMode || !data.expiryNotices)return;
    await registration.showNotification('Alpe · Fichas a renovar',{body:`Confira ${rows.length} ficha(s) no seu painel.`,tag:'alpe-expiry',icon:new URL('Assets/Alpe-192.png',document.baseURI).href});
    data.lastExpiryNotice=signature;save();
  } catch {toast('Os avisos de fichas continuam disponíveis no painel.');}
  finally {notifyingExpiry=false;}
}

navigator.serviceWorker?.addEventListener('message',event=>{
  if(event.data?.type==='open-expiry' && signedInAs==='coach'){
    data.studentMode=false;data.page='Visão geral';save();render();
    root.querySelector('.expiry-row')?.scrollIntoView({block:'center'});
  }
});
