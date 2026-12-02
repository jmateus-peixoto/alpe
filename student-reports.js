function pdfSection(text) {return {text,style:'section'};}
function pdfLabel(text) {return {text,style:'question'};}
function pdfText(text) {return {text,style:'answer'};}

function workoutPdfContent(workout,student) {
  const plan=student?assignedPlan(workout,student.id):workout;
  const content=[pdfText([plan.focus,plan.level,plan.duration && `Duração estimada: ${plan.duration} min`].filter(Boolean).join(' · '))];
  if(student)content.push(pdfText(workoutExpiryInfo(workout,student.id).label));
  plan.exercises.forEach((base,i)=>{
    const exercise=student?studentExercise(student.id,plan.id,base):base;
    const timed=/\d\s*s\b/i.test(exercise.sets || '');
    const prescription=exercise.setCount || exercise.repCount
      ? exercisePrescription(exercise)+(timed?' s':'')
      : exercise.sets || exercisePrescription(exercise);
    content.push(pdfLabel((i+1)+'. '+exercise.name),pdfText(`${prescription} · descanso de ${plannedRestSeconds(exercise)} s`));
    const muscles=normalizeExerciseMuscles(exercise.muscles,exercise.name);
    if(muscles.length)content.push(pdfText(muscles.join(' · ')));
    if(exercise.pausedForReview)content.push(pdfText('Pausado para revisão pelo personal.'));
    if(exercise.coachAdjustment)content.push(pdfText(exercise.coachAdjustment));
    if(/^https?:\/\//i.test(exercise.video || ''))content.push({...pdfText('Ver demonstração em vídeo'),link:exercise.video,style:'reportLink'});
  });
  if(!plan.exercises.length)content.push(pdfText('Nenhum exercício cadastrado.'));
  return content;
}

function createWorkoutPdf(workout,student) {
  const date=localDateKey();
  const heading=pdfHeading('FICHA DE TREINO',workout.name,[student?.name,data.brand.coach,formatDate(date)]);
  return createReportPdf({title:[workout.name,student?.name].filter(Boolean).join(' · '),
    filename:['treino',student?.name,workout.name].filter(Boolean).join('-'),date,content:heading.concat(workoutPdfContent(workout,student))});
}

function studentExerciseLogs(student) {
  const current=Object.entries(data.exerciseLogs).filter(([key])=>key.startsWith(student.id+'|'))
    .map(([key,record])=>({...record,workoutId:key.split('|')[1]}));
  return current.concat((data.exerciseLogArchive || []).filter(record=>record.studentId===student.id))
    .sort((a,b)=>(b.date || '').localeCompare(a.date || '') || (b.sessionStartedAt || 0)-(a.sessionStartedAt || 0));
}

async function createStudentReport(student) {
  const date=localDateKey(),id=student.id;
  const content=pdfHeading('FICHA COMPLETA DO ALUNO',student.name,[data.brand.coach,'Emitida em '+formatDate(date)]);
  const byDate=(a,b)=>(b.date || '').localeCompare(a.date || '');
  function section(title,items,empty='Nenhum registro.') {
    content.push(pdfSection(title),...(items.length?items:[pdfText(empty)]));
  }
  section('Cadastro',[
    ['Objetivo',student.goal],['Modalidade',student.modality],['Status',student.status],
    ['E-mail',student.email],['WhatsApp',student.whatsapp],['Faltas permitidas por semana',student.weeklyAbsenceLimit ?? 1]
  ].filter(([,v])=>v!=null && v!=='').map(([label,v])=>pdfText(label+': '+v)));

  const schedule=getStudentSchedule(id);
  section('Agenda semanal',weekDays.map(([day,label])=>pdfText(label+' · '+(workoutBy(schedule[day])?.name || 'Descanso'))));
  const assigned=data.workouts.filter(w=>w.students.includes(id));
  section('Treinos atribuídos',assigned.flatMap(w=>[pdfLabel(w.name),...workoutPdfContent(w,student)]),'Nenhum treino atribuído.');

  const attendance=Object.entries(data.attendanceRecords?.[id] || {}).sort(([a],[b])=>b.localeCompare(a));
  section('Histórico de presença',attendance.map(([day,record])=>pdfText([
    formatDate(day),{attended:'Compareceu',absent:'Faltou'}[record.status] || record.status,workoutBy(record.workoutId)?.name
  ].filter(Boolean).join(' · '))));
  const completions=Object.entries(data.workoutCompletions?.[id] || {}).flatMap(([workoutId,dates])=>
    dates.map(stamp=>({stamp,name:workoutBy(workoutId)?.name || 'Treino concluído'}))).sort((a,b)=>b.stamp.localeCompare(a.stamp));
  section('Sessões finalizadas',completions.map(({stamp,name})=>pdfText(new Date(stamp).toLocaleString('pt-BR')+' · '+name)));
  section('Séries registradas',studentExerciseLogs(student).flatMap(log=>[
    pdfLabel([formatDate(log.date),log.workoutName || workoutBy(log.workoutId)?.name,log.exercise].filter(Boolean).join(' · ')),
    ...(log.repTarget?[pdfText('Meta da sessão: '+log.repTarget+' · descanso de '+log.restSeconds+' s')]:[]),
    pdfText((log.sets || []).map((set,i)=>
      `Série ${i+1} · ${set.reps!=='' && set.reps!=null?set.reps+' reps':'repetições não informadas'} · ${set.weight!=='' && set.weight!=null?set.weight+' kg':'carga não informada'} · ${set.done?'concluída':'não marcada'}`
    ).join('\n') || 'Sem séries registradas.')
  ]));

  const metrics=[['weight','Peso (kg)'],['height','Altura (m)'],['leanMass','Massa magra (kg)'],['fatPct','Gordura corporal (%)'],
    ['waist','Cintura (cm)'],['hip','Quadril (cm)'],['chest','Peito (cm)'],['arm','Braço (cm)'],['thigh','Coxa (cm)'],...detailedMetrics];
  section('Evolução corporal',[...(data.tracking[id] || [])].sort(byDate).flatMap(r=>{
    const values=metrics.filter(([key])=>r[key]!=null && r[key]!=='').map(([key,label])=>label+': '+String(r[key]).replace(/^(\d+)\.(\d+)$/,'$1,$2'));
    return [pdfLabel([formatDate(r.date),r.frequency,r.source].filter(Boolean).join(' · ')),pdfText(values.join('   ·   ') || 'Sem medidas informadas.')];
  }));
  section('Feedbacks e orientações',data.feedback.filter(f=>f.studentId===id).sort(byDate).flatMap(f=>[
    pdfLabel([formatDate(f.date),workoutBy(f.workoutId)?.name,f.exercise].filter(Boolean).join(' · ')),
    pdfText([f.effort && 'Esforço: '+f.effort,f.pain && 'Relatou dor',f.unable && 'Não conseguiu concluir',
      f.reviewed?'Revisado pelo personal':'Pendente de revisão'].filter(Boolean).join(' · ')),
    ...[['Relato',f.note],['Ação do personal',f.action],['Orientação',f.coachNote]]
      .filter(([,value])=>value).map(([label,value])=>pdfText(label+': '+value))
  ]));
  section('Indicações do personal',data.indications.filter(item=>item.audience===id || item.audience===allStudentsAudience).flatMap(item=>[
    pdfLabel(item.title),pdfText([item.category,item.note].filter(Boolean).join(' · ')),
    ...(indicationLink(item.link)?[{...pdfText('Abrir indicação'),link:indicationLink(item.link),style:'reportLink'}]:[])
  ]));
  const intake=student.intake;
  section('Anamnese',intake?[pdfText([intake.modelName,formatDate(intake.updated)].filter(Boolean).join(' · ')),...intakePdfContent(student)]:[],'Aguardando as respostas do aluno.');
  let files;
  let received;
  try{received=await browserDocument('alpe-intake-pdfs','documents',id);}
  catch{content.push(pdfText('O armazenamento de anexos deste aparelho estava indisponível durante a exportação.'));}
  if(received){
    const src=await new Promise((resolve,reject)=>{
      const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(received);
    });
    files={intake:{src,name:received.name || 'anamnese.pdf',type:'application/pdf'}};
    content.push(pdfText('Anamnese recebida: '+files.intake.name+'. O arquivo original está nos anexos deste PDF.'));
  }
  return createReportPdf({title:'Ficha completa · '+student.name,filename:'ficha-'+student.name,date,content,files});
}
