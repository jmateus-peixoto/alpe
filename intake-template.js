function intakeKey(prefix) {
  return prefix+'_'+(globalThis.crypto?.randomUUID?.() || Date.now()+'_'+Math.random().toString(36).slice(2));
}

function storeIntakeLibrary(models,activeId) {
  const previous=data.intakeLibrary;
  data.intakeLibrary={models:models.filter(model=>model.id!==standardIntake.id),activeId};
  try{save();return true;}catch{data.intakeLibrary=previous;toast('Não foi possível salvar neste aparelho.');return false;}
}

function openIntakeLibrary() {
  const models=intakeModels(),active=selectedIntakeModel();
  function modelSummary(model) {
    const steps=model.steps.length, questions=model.steps.reduce((sum,step)=>sum+step.questions.length,0);
    return `${steps} ${steps===1?'etapa':'etapas'} · ${questions} ${questions===1?'pergunta':'perguntas'}`;
  }
  showModal(`<div class="modal-head"><h2 id="library-heading">Modelos de anamnese</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div>
    <p>O aluno recebe o modelo padrão no primeiro acesso. Você também pode escolher um modelo no cadastro de cada aluno.</p>
    <button class="primary-btn" data-new-model>${icon('plus','button-icon')} Criar modelo</button>
    ${models.map(model=>`<section class="template-step"><h3>${esc(model.name)}</h3>
      <p>${modelSummary(model)}${model.id===active.id?' · Padrão atual':''}</p>
      <div class="intake-actions">
      ${model.id===active.id?'':`<button class="outline-btn" data-use-model="${esc(model.id)}">Usar como padrão</button>`}
      ${model.id===standardIntake.id?'':`<button class="outline-btn" data-edit-model="${esc(model.id)}">Editar</button>`}
      <button class="outline-btn" data-copy-model="${esc(model.id)}">Personalizar cópia</button></div></section>`).join('')}`);
  const dialog=document.querySelector('.modal-backdrop [role="dialog"]');
  dialog.setAttribute('aria-labelledby','library-heading');
  dialog.querySelector('[data-new-model]').onclick=()=>editIntakeTemplate();
  dialog.onclick=event=>{
    const button=event.target.closest('[data-use-model],[data-edit-model],[data-copy-model]');
    if(!button)return;
    const model=models.find(item=>item.id===(button.dataset.useModel || button.dataset.editModel || button.dataset.copyModel));
    if(button.hasAttribute('data-use-model')){
      if(storeIntakeLibrary(models,model.id)){openIntakeLibrary();toast('Modelo padrão atualizado');}
    }else editIntakeTemplate(model,button.hasAttribute('data-copy-model'));
  };
}

function editIntakeTemplate(model,copy=false) {
  const newQuestion=()=>({key:intakeKey('q'),label:'',required:false});
  const steps=model ? structuredClone(model.steps) : [{title:'',questions:[newQuestion()]}];
  const editing=model && !copy;
  const name=copy ? ('Cópia de '+model.name).slice(0,80) : model?.name || '';
  showModal(`<div class="modal-head"><h2 id="template-heading">${editing?'Editar':'Criar'} modelo de anamnese</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div>
    <form id="intake-template-form"><div class="field"><label for="template-name">Nome do modelo</label><input id="template-name" name="modelName" required maxlength="80" value="${esc(name)}"></div><div class="template-steps"></div>
    <button type="button" class="outline-btn" data-action="add-step">${icon('plus','button-icon')} Adicionar etapa</button>
    <div class="modal-foot"><button type="button" class="outline-btn" data-close>Cancelar</button><button class="primary-btn">Salvar modelo</button></div></form>`);
  const form=document.querySelector('#intake-template-form'),list=form.querySelector('.template-steps');
  form.closest('[role="dialog"]').setAttribute('aria-labelledby','template-heading');

  function controls(kind,index,length) {
    const label=kind==='step'?'etapa':'pergunta';
    return `<div class="template-controls">${[['up','arrow-up','Mover '+label+' para cima',index===0],['down','arrow-down','Mover '+label+' para baixo',index===length-1],['remove','trash-2','Remover '+label,length===1]].map(([action,symbol,text,disabled])=>
      `<button type="button" class="icon-btn" data-action="${action}" aria-label="${text}" title="${text}" ${disabled?'disabled':''}>${icon(symbol)}</button>`).join('')}</div>`;
  }
  function draw(focusSelector) {
    list.innerHTML=steps.map((step,i)=>`<section class="template-step" data-step="${i}">
      <div class="template-line"><label for="step-title-${i}">Etapa ${i+1}</label>${controls('step',i,steps.length)}</div>
      <input id="step-title-${i}" data-title required maxlength="80" value="${esc(step.title)}" placeholder="Nome da etapa">
      ${step.questions.map((q,j)=>`<div class="template-question" data-question="${j}">
        <div class="template-line"><label for="question-${q.key}">Pergunta ${j+1}</label>${controls('question',j,step.questions.length)}</div>
        <input id="question-${q.key}" data-label required maxlength="240" value="${esc(q.label)}" placeholder="Escreva a pergunta">
        <div class="template-options"><label><input type="checkbox" data-required ${q.required?'checked':''}> Obrigatória</label>
        ${q.type==='weight'?'<small>Resposta em kg · usada na estimativa de água</small>':`<label>Resposta <select data-type>${[['text','Texto livre'],['short','Texto curto'],['integer','Número inteiro'],['decimal','Número decimal'],['yesNo','Sim ou não']].map(([value,label])=>`<option value="${value}" ${(q.type||'text')===value?'selected':''}>${label}</option>`).join('')}</select></label>`}</div>
      </div>`).join('')}
      <button type="button" class="text-link" data-action="add-question">Adicionar pergunta</button></section>`).join('');
    if(focusSelector)list.querySelector(focusSelector)?.focus();
  }
  list.oninput=event=>{
    const field=event.target,step=steps[Number(field.closest('[data-step]').dataset.step)];
    field.setCustomValidity('');
    if(field.hasAttribute('data-title'))step.title=field.value;
    else {
      const question=step.questions[Number(field.closest('[data-question]').dataset.question)];
      if(field.hasAttribute('data-required'))question.required=field.checked;
      else if(field.hasAttribute('data-type'))question.type=field.value;
      else question.label=field.value;
    }
  };
  form.onclick=event=>{
    const button=event.target.closest('[data-action]');
    if(!button)return;
    const action=button.dataset.action;
    if(action==='add-step'){
      steps.push({title:'',questions:[newQuestion()]});
      draw('#step-title-'+(steps.length-1));return;
    }
    const i=Number(button.closest('[data-step]').dataset.step),questions=steps[i].questions;
    if(action==='add-question'){
      const question=newQuestion();questions.push(question);draw('#question-'+question.key);return;
    }
    const row=button.closest('[data-question]'),items=row?questions:steps,index=row?Number(row.dataset.question):i;
    let next=index;
    if(action==='remove'){
      if(items.length===1)return;
      items.splice(index,1);next=Math.min(index,items.length-1);
    } else {
      next=index+(action==='up'?-1:1);
      if(next<0||next>=items.length)return;
      [items[index],items[next]]=[items[next],items[index]];
    }
    draw(row?'#question-'+items[next].key:'#step-title-'+next);
  };
  form.onsubmit=event=>{
    event.preventDefault();
    const empty=[...form.querySelectorAll('input[required]')].find(input=>!input.value.trim());
    if(empty){empty.setCustomValidity('Preencha este campo.');empty.reportValidity();return;}
    const models=intakeModels(),name=form.elements.modelName.value.trim();
    if(models.some(item=>(!editing || item.id!==model.id) && item.name.localeCompare(name,'pt-BR',{sensitivity:'base'})===0)){
      form.elements.modelName.setCustomValidity('Escolha outro nome para distinguir os modelos.');form.elements.modelName.reportValidity();return;
    }
    const saved={id:editing?model.id:intakeKey('model'),name,steps:steps.map(step=>({title:step.title.trim(),questions:step.questions.map(q=>({...q,label:q.label.trim()}))}))};
    const updated=editing?models.map(item=>item.id===model.id?saved:item):[...models,saved];
    if(storeIntakeLibrary(updated,selectedIntakeModel().id)){openIntakeLibrary();toast('Modelo de anamnese salvo');}
  };
  form.elements.modelName.oninput=event=>event.target.setCustomValidity('');
  draw();
}
