// Work on a detached copy until the personal saves the template.
function editIntakeTemplate() {
  const steps=structuredClone(data.intakeTemplate || defaultIntakeSteps);
  const newQuestion=()=>({key:'q_'+(globalThis.crypto?.randomUUID?.() || Date.now()+'_'+Math.random().toString(36).slice(2)),label:'',required:false});
  showModal(`<div class="modal-head"><h2 id="template-heading">Personalizar anamnese</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div>
    <p>As alterações valem para as próximas anamneses. As respostas anteriores continuam vinculadas às perguntas originais.</p>
    <form id="intake-template-form"><div class="template-steps"></div>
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
        ${q.type==='weight'?'<small>Resposta em kg · usada na estimativa de água</small>':''}</div>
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
    const empty=[...list.querySelectorAll('input[required]')].find(input=>!input.value.trim());
    if(empty){empty.setCustomValidity('Preencha este campo.');empty.reportValidity();return;}
    const previous=data.intakeTemplate;
    data.intakeTemplate=steps.map(step=>({title:step.title.trim(),questions:step.questions.map(q=>({...q,label:q.label.trim()}))}));
    try{save();}catch{data.intakeTemplate=previous;toast('Não foi possível salvar o modelo neste aparelho.');return;}
    closeModal();render();toast('Modelo de anamnese salvo');
  };
  draw();
}
