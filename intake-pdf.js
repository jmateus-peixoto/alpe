function pdfHeading(category,title,details) {
  return [
    {text:category,color:'#59457b',bold:true,fontSize:10,characterSpacing:1},
    {text:title,fontSize:23,bold:true,margin:[0,5,0,3]},
    {text:details.filter(Boolean).join('  ·  '),color:'#505462',margin:[0,0,0,8]}
  ];
}

function intakePdfContent(student) {
  const answers=student.intake,content=[];
  for(const step of intakeStepsFor(student)){
    content.push({text:step.title,style:'section'});
    for(const question of step.questions){
      const value=String(answers[question.key] ?? '').trim();
      content.push({text:question.label,style:'question'},{text:value || 'Sem resposta',style:'answer'});
    }
  }
  return content;
}

function createIntakePdf(student) {
  const {modelName,updated}=student.intake;
  const content=pdfHeading('ANAMNESE',student.name,[modelName,'Respondida em '+formatDate(updated),data.brand.coach]);
  return createReportPdf({title:(modelName || 'Anamnese')+' · '+student.name,filename:'anamnese-'+student.name,date:updated,content:content.concat(intakePdfContent(student))});
}

async function createReportPdf({title,filename,date,content,files}) {
  await import('./Assets/pdfmake/pdfmake.min.js');
  await import('./Assets/pdfmake/vfs_fonts.js');
  const pdf=pdfMake.createPdf({
    info:{title},files,pageSize:'A4',pageMargins:[44,40,44,48],
    defaultStyle:{font:'Roboto',fontSize:11,color:'#222430',lineHeight:1.15},
    styles:{
      section:{fontSize:15,bold:true,color:'#483967',margin:[0,14,0,3]},
      question:{bold:true,margin:[0,7,0,2]},
      answer:{color:'#404452'}
    },
    pageBreakBefore:(node,nearby)=>{
      if(!['section','question'].includes(node.style))return false;
      const following=nearby.getFollowingNodesOnPage();
      return !following.some(item=>item.style==='answer');
    },
    footer:(page,total)=>({text:'Alpe   ·   '+page+' / '+total,alignment:'right',fontSize:9,color:'#595c68',margin:[44,16,44,0]}),
    content
  });
  const blob=await pdf.getBlob();
  const slug=filename.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase() || 'relatorio';
  return new File([blob],`${slug}-${date || localDateKey()}.pdf`,{type:'application/pdf'});
}

function downloadReportPdf(file) {
  const link=document.createElement('a'),url=URL.createObjectURL(file);
  link.href=url;link.download=file.name;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

async function openReportPdf(title,description,generate) {
  showModal(`<div class="modal-head"><h2 id="pdf-heading">${esc(title)}</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></div>
    <p>${esc(description)}</p><p data-pdf-status role="status">Preparando documento…</p>
    <div class="intake-actions" data-pdf-actions></div>`);
  const dialog=document.querySelector('.modal-backdrop .modal'),status=dialog.querySelector('[data-pdf-status]');
  dialog.setAttribute('aria-labelledby','pdf-heading');
  const fallback='Baixe o PDF e anexe o arquivo à conversa no WhatsApp.';
  try{
    const file=await generate();
    if(!dialog.isConnected)return;
    const payload={files:[file]};
    const canShare=typeof navigator.share==='function' && navigator.canShare?.(payload);
    status.textContent=canShare?'Ao compartilhar, escolha o WhatsApp e selecione a conversa.':fallback;
    dialog.querySelector('[data-pdf-actions]').innerHTML=`${canShare?'<button class="primary-btn" data-pdf-share>Compartilhar PDF</button>':''}
      <button class="${canShare?'outline-btn':'primary-btn'}" data-pdf-download>Baixar PDF</button>`;
    dialog.querySelector('[data-pdf-download]').onclick=()=>downloadReportPdf(file);
    if(canShare)dialog.querySelector('[data-pdf-share]').onclick=async event=>{
      const button=event.currentTarget;button.disabled=true;
      try{await navigator.share(payload);}
      catch(error){if(error.name!=='AbortError')status.textContent=fallback;}
      finally{button.disabled=false;}
    };
  }catch{status.textContent='Não foi possível gerar o PDF. Feche esta janela e tente novamente.';}
}

function receivedIntakeControls(student) {
  return `<div class="intake-actions" data-received-intake="${esc(student.id)}">
    <button type="button" class="outline-btn" data-attach-intake>Anexar PDF recebido</button>
    <input type="file" accept="application/pdf,.pdf" hidden>
    <button type="button" class="outline-btn" data-download-received hidden>Baixar PDF recebido</button></div>`;
}

function wireReportExports() {
  root.querySelectorAll('[data-workout-pdf]').forEach(button=>{
    button.onclick=()=>{
      const workout=workoutBy(button.dataset.workoutPdf),student=studentBy(button.dataset.planStudent);
      openReportPdf('PDF do treino',[workout.name,student?.name].filter(Boolean).join(' · '),()=>createWorkoutPdf(workout,student));
    };
  });
  const report=root.querySelector('[data-student-report]');
  if(report)report.onclick=()=>{
    const student=studentBy(report.dataset.studentReport);
    openReportPdf('Ficha completa do aluno',student.name,()=>createStudentReport(student));
  };
  const exportButton=root.querySelector('[data-intake-pdf]');
  if(exportButton)exportButton.onclick=()=>{
    const student=studentBy(exportButton.dataset.intakePdf);
    openReportPdf('PDF da anamnese',student.name+' · '+(student.intake.modelName || 'Anamnese'),()=>createIntakePdf(student));
  };
  const controls=root.querySelector('[data-received-intake]');
  if(!controls)return;
  const input=controls.querySelector('input'),attach=controls.querySelector('[data-attach-intake]'),download=controls.querySelector('[data-download-received]');
  const key=controls.dataset.receivedIntake;
  let revision=0;
  function show(file) {
    if(!controls.isConnected || !file)return;
    download.hidden=false;download.onclick=()=>downloadReportPdf(file);attach.textContent='Substituir PDF recebido';
  }
  browserDocument('alpe-intake-pdfs','documents',key).then(file=>{if(!revision)show(file);}).catch(()=>{});
  attach.onclick=()=>input.click();
  input.onchange=async()=>{
    const file=input.files[0];
    if(!file)return;
    attach.disabled=true;input.value='';
    try{
      if(!(await file.slice(0,1024).text()).includes('%PDF-')){toast('Selecione um arquivo PDF.');return;}
      await browserDocument('alpe-intake-pdfs','documents',key,file);
      revision++;show(file);toast('PDF salvo na ficha do aluno');
    }catch{toast('Não foi possível salvar o PDF neste aparelho.');}
    finally{attach.disabled=false;}
  };
}
