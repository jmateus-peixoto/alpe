// The prototype shares these records between the two views in the same browser.
const legacyIntakeSteps = [
  {title:'Objetivo', questions:[{key:'goal', label:'O que você quer alcançar com os treinos?', required:true}]},
  {title:'Rotina', questions:[
    {key:'routine', label:'Como é sua rotina de atividade física?'},
    {key:'availability', label:'Quais dias e horários funcionam para você?'}
  ]},
  {title:'Saúde', questions:[
    {key:'limitations', label:'Tem alguma dor, lesão ou restrição para o exercício?'},
    {key:'guidance', label:'Há alguma orientação de saúde que seu personal precisa conhecer?'},
    {key:'weight', label:'Peso atual em kg', type:'weight'}
  ]}
];

const standardIntake = {id:'standard', name:'Avaliação Padrão', steps:[
  {title:'Identificação e treino', questions:[
    {key:'fullName', label:'Qual é o seu nome completo?', type:'short', required:true},
    {key:'goal', label:'Qual é o seu objetivo?', required:true},
    {key:'availability', label:'Quantos dias você tem disponíveis para treinar e quais são eles?'},
    {key:'minutes', label:'Quantos minutos você tem disponíveis para cada dia de treino?', type:'integer'}
  ]},
  {title:'Medidas', questions:[
    {key:'age', label:'Qual é a sua idade em anos?', type:'integer'},
    {key:'height', label:'Qual é a sua altura em cm?', type:'decimal'},
    {key:'weight', label:'Qual é o seu peso em kg?', type:'weight'},
    {key:'clothingSize', label:'Qual é o seu manequim?', type:'short'}
  ]},
  {title:'Rotina e saúde', questions:[
    {key:'routine', label:'Você pratica atividade física? Se sim, há quanto tempo?'},
    {key:'health', label:'Você tem algum problema de saúde ou usa algum medicamento? Se sim, informe qual.'},
    {key:'nutrition', label:'Você faz acompanhamento nutricional?', type:'yesNo'},
    {key:'limitations', label:'Você tem alguma lesão ou limitação? Se sim, qual?'}
  ]},
  {title:'Atividade física', questions:[
    {key:'heart', label:'Algum médico já disse que você tem um problema no coração e recomendou que faça atividade física somente sob supervisão médica?', type:'yesNo'},
    {key:'chestExercise', label:'Você sente dor no peito ao praticar atividade física?', type:'yesNo'},
    {key:'chestMonth', label:'Você sentiu dor no peito no último mês?', type:'yesNo'},
    {key:'dizziness', label:'Você tende a perder a consciência ou cair por tontura ou desmaio?', type:'yesNo'},
    {key:'boneMuscle', label:'Você tem algum problema ósseo ou muscular que poderia piorar com a prática de atividade física?', type:'yesNo'},
    {key:'heartMedication', label:'Algum médico já recomendou medicamentos para sua pressão arterial, circulação ou coração?', type:'yesNo'},
    {key:'otherRestriction', label:'Por experiência própria ou orientação médica, você conhece outra razão física que impeça a prática de atividade física sem supervisão médica?', type:'yesNo'}
  ]},
  {title:'Confirmação', questions:[
    {key:'acknowledgment', label:'Você está ciente das informações fornecidas e concorda em receber o acompanhamento de treino pelo aplicativo?', type:'yesNo', required:true}
  ]}
]};

function intakeModels() {
  const custom=data.intakeLibrary?.models ?? (data.intakeTemplate
    ? [{id:'previous',name:'Meu modelo anterior',steps:data.intakeTemplate}] : []);
  return [standardIntake,...custom];
}

function selectedIntakeModel(student) {
  const models=intakeModels();
  return models.find(model=>model.id===student?.intakeModelId)
    || models.find(model=>model.id===data.intakeLibrary?.activeId) || standardIntake;
}

function intakeStepsFor(student) {
  return student.intake ? student.intake.steps || legacyIntakeSteps : selectedIntakeModel(student).steps;
}

function intakeModelField(student) {
  if(student?.intake)return '';
  return `<div class="field"><label for="student-intake-model">Anamnese do primeiro acesso</label>
    <select id="student-intake-model" name="intakeModelId"><option value="">Usar padrão atual · ${esc(selectedIntakeModel().name)}</option>
    ${intakeModels().map(model=>`<option value="${esc(model.id)}" ${model.id===student?.intakeModelId?'selected':''}>${esc(model.name)}</option>`).join('')}</select></div>`;
}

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
  const intakeSteps=intakeStepsFor(student);
  const indicators = intakeSteps.map((step,i)=>`<li><span class="intake-number" aria-hidden="true">${i+1}</span>${esc(step.title)}</li>`);
  const panels = intakeSteps.map((step,i)=>{
    const fields=step.questions.map(({key,label,type,required})=>{
      const value=answers[key] ?? ({fullName:student.name,goal:student.goal}[key] || '');
      const attrs=`id="intake-${key}" name="${key}" ${required?'required':''}`;
      let input;
      if(type==='yesNo')input=`<select ${attrs}><option value="">Selecione</option>${['Sim','Não'].map(choice=>`<option ${value===choice?'selected':''}>${choice}</option>`).join('')}</select>`;
      else if(type==='short')input=`<input ${attrs} maxlength="240" value="${esc(value)}">`;
      else if(['weight','integer','decimal'].includes(type)){
        const minimum=['age','height','minutes'].includes(key)?'min="1"':'';
        const limits=type==='weight'?'min="1" max="600" step="0.1"':`${minimum} step="${type==='integer'?'1':'any'}"`;
        input=`<input ${attrs} type="number" inputmode="${type==='integer'?'numeric':'decimal'}" ${limits} value="${esc(value)}">`;
      } else input=`<textarea ${attrs} maxlength="1000">${esc(value)}</textarea>`;
      return `<div class="field"><label for="intake-${key}">${esc(label)}${required?'':' (opcional)'}</label>${input}</div>`;
    });
    return `<fieldset aria-label="${esc(step.title)}" ${i?'hidden disabled':''}>${fields.join('')}</fieldset>`;
  });
  return `<form class="intake-form" data-intake-form>
    <p class="intake-progress" tabindex="-1"></p>
    <ol class="intake-steps" aria-label="Etapas da anamnese">${indicators.join('')}</ol>
    ${panels.join('')}
    <div class="intake-actions"><button type="button" class="outline-btn" data-intake-back hidden>Voltar</button>
    <button type="submit" class="primary-btn">Continuar</button></div></form>`;
}

function wireIntake(form,student) {
  const intakeSteps=intakeStepsFor(student);
  const panels=[...form.querySelectorAll('fieldset')], markers=[...form.querySelectorAll('.intake-steps li')];
  const progress=form.querySelector('.intake-progress'), back=form.querySelector('[data-intake-back]'), submit=form.querySelector('[type="submit"]');
  let current=0;
  function showStep(index,focus=true) {
    current=index;
    panels.forEach((panel,i)=>{
      panel.hidden=panel.disabled=i!==current;
      if(i===current)markers[i].setAttribute('aria-current','step');
      else markers[i].removeAttribute('aria-current');
      markers[i].classList.toggle('complete',i<current);
    });
    progress.textContent=`Etapa ${index+1} de ${panels.length} · ${intakeSteps[index].title}`;
    back.hidden=index===0;
    submit.textContent=index===panels.length-1?'Salvar anamnese':'Continuar';
    if(focus)progress.focus();
  }
  showStep(0,false);
  back.onclick=()=>showStep(current-1);
  form.oninput=event=>event.target.setCustomValidity('');
  form.onsubmit = event => {
    event.preventDefault();
    const blank=[...panels[current].querySelectorAll('[required]')].find(field=>!field.value.trim());
    if(blank){
      blank.setCustomValidity('Preencha esta resposta para continuar.');
      blank.reportValidity();return;
    }
    if(current<panels.length-1){showStep(current+1);return;}
    panels.forEach(panel=>panel.disabled=false);
    const answers=Object.fromEntries(new FormData(form));
    const previous=student.intake;
    const modelName=previous ? previous.modelName : selectedIntakeModel(student).name;
    student.intake={...answers,modelName,steps:structuredClone(intakeSteps),updated:localDateKey()};
    try{save();}catch{student.intake=previous;showStep(current,false);toast('Não foi possível salvar a anamnese neste aparelho.');return;}
    closeModal();render();toast('Anamnese salva');
  };
}

function firstIntake(student) {
  root.innerHTML = `<main class="intake-welcome panel"><div class="brand">${brandMark(studentTheme(student.id))}</div>
  <h1>${esc(selectedIntakeModel(student).name)}</h1><p>Responda à anamnese antes de começar. Você pode rever as respostas no seu perfil.</p>
  ${intakeForm(student)}<button class="text-link" data-leave-intake>Sair da conta</button></main>`;
  wireIntake(root.querySelector('[data-intake-form]'),student);
  root.querySelector('[data-leave-intake]').onclick = signOut;
}

function intakeCard(student, editable=false) {
  const answers = student.intake;
  const rows = intakeStepsFor(student).flatMap(step=>step.questions);
  if (!answers) return `<section class="panel care-card"><h3>Anamnese</h3><p>Aguardando o primeiro acesso do aluno.</p></section>`;
  const text = ['Anamnese · '+student.name,answers.modelName,...rows.filter(({key})=>answers[key]).map(({key,label})=>label+' — '+answers[key])].filter(Boolean);
  return `<details class="panel care-card"><summary>Anamnese · ${formatDate(answers.updated)}</summary>${answers.modelName?`<h3>${esc(answers.modelName)}</h3>`:''}<dl>
   ${rows.map(({key,label})=>`<dt>${esc(label)}</dt><dd>${esc(answers[key]||'Sem resposta')}</dd>`).join('')}</dl>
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
   '<p>A estimativa ficará disponível quando houver um peso registrado.</p>'}</section>`;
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
