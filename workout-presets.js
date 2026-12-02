const defaultWorkoutPresets={
  setCount:['2','3','4','5','6','10'],repCount:['4-6','6-8','8-10','10-12','10-15'],restSeconds:['30','40','50','60','180']
};
const presetLabels={setCount:'Séries',repCount:'Repetições por série',restSeconds:'Descanso entre séries'};
const sessionPermissionFields={setCount:'allowExtraSets',repCount:'allowRepChanges',restSeconds:'allowRestChanges'};
function sessionPermissions(workout){
  return Object.fromEntries(Object.entries(sessionPermissionFields).map(([key,field])=>[key,workout?.[field]!==false]));
}
function permissionEditor(workout){
  const permissions=sessionPermissions(workout);
  return `<fieldset class="session-permissions"><legend>O que o aluno pode ajustar durante o treino?</legend>
    ${Object.entries(sessionPermissionFields).map(([key,field])=>`<label class="check-option"><input type="checkbox" name="${field}" ${permissions[key]?'checked':''}> ${key==='repCount'?'Meta de repetições':presetLabels[key]}</label>`).join('')}
    <p class="form-hint">Desmarque uma opção para fixar o valor prescrito. O aluno sempre pode registrar a carga e as repetições que fez.</p></fieldset>`;
}
function sessionPrescription(exercise,draft,allowed){
  return {...exercise,
    setCount:(allowed.setCount && draft?.sets?.length) || plannedSetCount(exercise),
    repRange:(allowed.repCount && draft?.targets?.repCount) || repTarget(exercise),
    restSeconds:allowed.restSeconds?(draft?.targets?.restSeconds ?? plannedRestSeconds(exercise)):plannedRestSeconds(exercise)
  };
}
function workoutPresets(student){return student?.workoutPresets || data.workoutPresets || defaultWorkoutPresets;}
function timedExercise(ex){return /\d\s*s\b/i.test(ex.sets || '');}
function repTarget(ex){
  return ex.repRange || String(ex.sets || '').match(/[×x]\s*(\d+\s*[-–]\s*\d+)/i)?.[1].replace(/\s/g,'').replace('–','-') || String(plannedRepCount(ex));
}
function presetLabel(kind,value){
  if(kind==='restSeconds')return Number(value)>=60 && Number(value)%60===0?Number(value)/60+' min':value+' s';
  return String(value).replace('-','–');
}
function presetOptions(kind,values,selected){
  const current=String(selected);
  return [...new Set([...values,current])].map(v=>`<option value="${esc(v)}" ${v===current?'selected':''}>${esc(presetLabel(kind,v))}</option>`).join('');
}
function presetField(kind,values,selected,readOnly=false){
  if(readOnly){
    return `<dl class="preset-field prescribed-value"><dt>${presetLabels[kind]}</dt><dd>${esc(presetLabel(kind,selected))}</dd></dl>`;
  }
  return `<label class="field preset-field"><span>${presetLabels[kind]}</span><select name="${kind}" data-preset="${kind}">${presetOptions(kind,values,selected)}</select></label>`;
}
function newExerciseDefaults(student){
  const p=workoutPresets(student),pick=(k,v)=>p[k].includes(v)?v:p[k][0];
  const target=pick('repCount','10-12'),count=pick('setCount','3'),rest=pick('restSeconds','60');
  return {name:'',setCount:Number(count),repCount:Number(target.split('-')[0]),repRange:target,sets:count+' × '+target,restSeconds:Number(rest),video:'',videoId:'',muscles:[]};
}
function parsePresetList(kind,text){
  const values=text.split(/[,;\/\n]+/).map(v=>v.trim().replace(/\s*[-–—]\s*/g,'-')).filter(Boolean);
  if(!values.length)throw Error('Inclua pelo menos uma opção.');
  return [...new Set(values.map(value=>{
    const range=kind==='repCount', match=value.match(range?/^(\d+)(?:-(\d+))?$/:/^(\d+)$/);
    const lo=Number(match?.[1]),hi=Number(match?.[2] ?? lo);
    if(!match || !Number.isSafeInteger(hi) || lo<(kind==='restSeconds'?0:1) || hi<lo || (kind==='setCount' && hi>99) || (range && hi>999))
      throw Error(range?'Use números ou faixas crescentes, como 8-10.':'Use números inteiros separados por vírgula.');
    return hi!==lo?lo+'-'+hi:String(lo);
  }))];
}
function editWorkoutPresets(student){
  const presets=workoutPresets(student);
  showModal(`<div class="modal-head"><h2>Opções de prescrição</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div>
  <p>${student?'Opções para '+esc(student.name)+'.':'Opções da biblioteca de treinos.'} Separe os valores por vírgula.</p>
  <form id="presets-form">${Object.keys(presetLabels).map(k=>`<label class="field preset-field"><span>${presetLabels[k]}${k==='restSeconds'?' (segundos)':''}</span>
  <input name="${k}" required value="${esc(presets[k].join(', '))}"></label>`).join('')}
  <div class="modal-foot"><button type="button" class="outline-btn" data-close>Cancelar</button><button class="primary-btn">Salvar opções</button></div></form>`);
  const form=document.querySelector('#presets-form');
  form.oninput=e=>e.target.setCustomValidity('');
  form.onsubmit=e=>{
    e.preventDefault();const updated={};
    for(const kind of Object.keys(presetLabels)){
      const input=form.elements[kind];
      try{updated[kind]=parsePresetList(kind,input.value);}catch(error){input.setCustomValidity(error.message);input.reportValidity();return;}
    }
    const owner=student || data,old=owner.workoutPresets;owner.workoutPresets=updated;
    try{save();}catch{owner.workoutPresets=old;toast('Não foi possível salvar as opções.');return;}
    root.querySelectorAll('#exercise-fields select[data-preset]').forEach(field=>{
      field.innerHTML=presetOptions(field.name,updated[field.name],field.value);
    });
    closeModal();toast('Opções de prescrição salvas');
  };
}
