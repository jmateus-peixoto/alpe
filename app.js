let data = {...seed, ...storedDemo};
data.tracking=data.tracking||structuredClone(seed.tracking);data.feedback=data.feedback||structuredClone(seed.feedback);data.exerciseLogs=data.exerciseLogs||{};data.studentAdjustments=data.studentAdjustments||{};data.studentSchedule=data.studentSchedule||{};data.attendanceRecords=data.attendanceRecords||{};data.students.forEach(student=>{student.modality=student.modality||'Presencial';student.status=student.status==='Ativa'?'Ativo':student.status==='Pausada'?'Inativo':student.status||'Ativo';student.weeklyAbsenceLimit=Number(student.weeklyAbsenceLimit)||1});data.trackingStudentConfirmed=false;data.appearanceAudit=data.appearanceAudit||[];data.brand.secondary=data.brand.secondary||'#222222';data.brand.logoDark=data.brand.logoDark||'';data.brand.symbol=data.brand.symbol||'';data.brand.textOnPrimary=data.brand.textOnPrimary||'auto';data.selectedTrackingStudent=data.selectedTrackingStudent||'s1';data.studentThemePreferences=data.studentThemePreferences&&typeof data.studentThemePreferences==='object'?data.studentThemePreferences:{};data.financePayments=data.financePayments&&typeof data.financePayments==='object'?data.financePayments:{};data.workoutCompletions=data.workoutCompletions&&typeof data.workoutCompletions==='object'?data.workoutCompletions:{};Object.entries(data.attendanceRecords).forEach(([studentId,records])=>Object.entries(records||{}).forEach(([date,record])=>{if(record.status!=='attended'||!record.workoutId)return;data.workoutCompletions[studentId]=data.workoutCompletions[studentId]||{};const history=data.workoutCompletions[studentId][record.workoutId]||(data.workoutCompletions[studentId][record.workoutId]=[]);if(!history.some(completion=>String(completion).slice(0,10)===date))history.push(`${date}T00:00:00.000Z`)}));data.brand.pixKey=data.brand.pixKey||'';data.brand.attendanceMode=['Online','Presencial','Ambos'].includes(data.brand.attendanceMode)?data.brand.attendanceMode:'';const demoBilling={s1:{hourlyRate:80,weeklyFrequency:3,paymentDay:5},s2:{modality:'Online',onlineMonthlyRate:390,paymentDay:10},s3:{hourlyRate:90,weeklyFrequency:2,paymentDay:15},s4:{modality:'Online',onlineMonthlyRate:300,paymentDay:25}};data.students.forEach(student=>{if(student.hourlyRate===undefined&&student.onlineMonthlyRate===undefined)Object.assign(student,demoBilling[student.id]||{hourlyRate:0,weeklyFrequency:3,onlineMonthlyRate:0,paymentDay:5});student.whatsapp=student.whatsapp||''});if(data.brand?.name==='Forma'){data.brand.name='Alpe';if(['#B8EF66','#FF7840','#F2643F'].includes((data.brand.color||'').toUpperCase()))data.brand.color='#D7FF3C';if(!data.brand.secondary||data.brand.secondary==='#222222')data.brand.secondary='#16181C';}
// Replace the retired demo identity while retaining fields edited by the personal.
const previousDemoLogos={logo:'Assets/Camila-Rocha-Personal-Dark.svg',logoDark:'Assets/Camila-Rocha-Personal-White.svg',symbol:'Assets/Camila-Rocha-Personal-Icon.svg'};
const retiredDemo=data.brand.logo===previousDemoLogos.logo;
const hasDemoAssets=Object.entries(previousDemoLogos).some(([key,value])=>data.brand[key]===value);
if(hasDemoAssets){
  for(const [key,value] of Object.entries(previousDemoLogos)){
    if(data.brand[key]===value)data.brand[key]=retiredDemo?demoCoachBrand[key]:'';
  }
  if(retiredDemo){
    if(data.brand.name==='Camila Rocha Personal')data.brand.name=demoCoachBrand.name;
    if(data.brand.coach==='Camila Rocha')data.brand.coach=demoCoachBrand.coach;
    if(['#C8F36A','#8B5CF6','#8254EB'].includes(data.brand.color?.toUpperCase()))data.brand.color=demoCoachBrand.color;
    if(['#203227','#29154A'].includes(data.brand.secondary?.toUpperCase()))data.brand.secondary=demoCoachBrand.secondary;
  }
}
data.indications = Array.isArray(data.indications) ? data.indications : [];
const save=()=>localStorage.setItem(demoStorageKey,JSON.stringify(data));
if (!storedDemo || hasDemoAssets) save();
const root=document.querySelector('#app');const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const initials=n=>n.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();const studentBy=id=>data.students.find(s=>s.id===id);const workoutBy=id=>data.workouts.find(w=>w.id===id);let toastTimer,restTimerInterval=null;let appearanceDraft=null,appearanceSource='manual',extractedPalette=[],appearancePreviewTheme='light';
function icon(name,className='ui-icon'){return `<i data-lucide="${name}" class="${className}" aria-hidden="true"></i>`}
function mountLucideIcons(scope=document.body){if(!window.lucide?.createIcons)return;window.lucide.createIcons({root:scope})}
let lucideMountQueued=false;
const lucideIconObserver=new MutationObserver(records=>{if(!window.lucide?.createIcons||lucideMountQueued)return;const needsIcons=records.some(record=>[...record.addedNodes].some(node=>node.nodeType===1&&(node.matches?.('i[data-lucide]')||node.querySelector?.('i[data-lucide]'))));if(!needsIcons)return;lucideMountQueued=true;requestAnimationFrame(()=>{mountLucideIcons();lucideMountQueued=false})});
lucideIconObserver.observe(document.body,{childList:true,subtree:true});
const defaultBrand={name:'Alpe',coach:'Rafael Mendes',color:demoCoachBrand.color,secondary:demoCoachBrand.secondary,textOnPrimary:'auto',logo:'',logoDark:'',symbol:''};
const exerciseCatalog=['Agachamento livre','Agachamento goblet','Leg press 45°','Cadeira extensora','Mesa flexora','Stiff com halteres','Levantamento terra romeno','Elevação pélvica','Abdução de quadril na máquina','Panturrilha em pé','Supino reto com barra','Supino reto com halteres','Supino inclinado com halteres','Crucifixo na máquina','Peck deck','Puxada frontal','Remada baixa','Remada curvada','Remada unilateral com halter','Desenvolvimento de ombros','Elevação lateral','Rosca direta','Rosca martelo','Tríceps na polia','Tríceps francês','Prancha','Prancha lateral','Abdominal crunch','Esteira','Bicicleta ergométrica','Cadeira abdutora','Flexão inclinada'];
const muscleRules=[
 {pattern:/agachamento|leg press|cadeira extensora/i,muscles:['Quadríceps','Glúteos']},
 {pattern:/mesa flexora|stiff|terra romeno/i,muscles:['Posterior de coxa','Glúteos']},
 {pattern:/elevação pélvica|abdução de quadril|cadeira abdutora/i,muscles:['Glúteos']},
 {pattern:/panturrilha/i,muscles:['Panturrilhas']},
 {pattern:/supino|crucifixo|peck deck|flexão/i,muscles:['Peitoral','Tríceps']},
 {pattern:/puxada|remada/i,muscles:['Costas','Bíceps']},
 {pattern:/desenvolvimento|elevação lateral/i,muscles:['Ombros']},
 {pattern:/rosca/i,muscles:['Bíceps']},
 {pattern:/tríceps/i,muscles:['Tríceps']},
 {pattern:/prancha|abdominal/i,muscles:['Abdômen']},
 {pattern:/esteira|bicicleta/i,muscles:['Cardiorrespiratório']}
];
function suggestedMuscles(exerciseName){return muscleRules.find(rule=>rule.pattern.test(exerciseName||''))?.muscles||[]}
function normalizeExerciseMuscles(value,exerciseName=''){
 const entered=Array.isArray(value)?value:String(value||'').split(/[,;]/);
 const muscles=entered.map(muscle=>String(muscle).trim()).filter(Boolean);
 return [...new Set(muscles.length?muscles:suggestedMuscles(exerciseName))];
}
function workoutMuscleGroups(workout){return [...new Set((workout?.exercises||[]).flatMap(exercise=>normalizeExerciseMuscles(exercise.muscles,exercise.name)))];}
function completedWorkoutSessions(studentId,workoutId){
 const completionHistory=data.workoutCompletions?.[studentId]?.[workoutId];
 if(Array.isArray(completionHistory))return completionHistory.length;
 return Object.values(data.attendanceRecords?.[studentId]||{}).filter(record=>record.status==='attended'&&record.workoutId===workoutId).length;
}
function recordWorkoutCompletion(studentId,workoutId){
 data.workoutCompletions[studentId]=data.workoutCompletions[studentId]||{};
 data.workoutCompletions[studentId][workoutId]=data.workoutCompletions[studentId][workoutId]||[];
 data.workoutCompletions[studentId][workoutId].push(new Date().toISOString());
}
function workoutExpiryInfo(workout,studentId){
 const renewal=workout.renewals?.[studentId];
 if(workout.expiryMode==='date' && workout.expiryDate){
   const date=renewal?.date || workout.expiryDate;
   const days=(Date.parse(date)-Date.parse(localDateKey()))/86400000;
   return {expired:days<0,soon:days>=0 && days<=7,label:(days<0?'Venceu em ':'Vence em ')+formatDate(date)};
 }
 if(workout.expiryMode==='sessions' && Number(workout.maxSessions)>0){
   const limit=renewal?.limit || Number(workout.maxSessions), done=completedWorkoutSessions(studentId,workout.id);
   return {expired:done>=limit,soon:limit-done<=2,label:done>=limit?'Sessões previstas concluídas':(limit-done)+' sessões restantes'};
 }
 return {expired:false,soon:false,label:'Sem prazo definido'};
}
function studentAdjustmentKey(studentId,workoutId,exerciseName){return `${studentId}|${workoutId}|${exerciseName}`}
function studentExercise(studentId,workoutId,exercise){return{...exercise,...(data.studentAdjustments[studentAdjustmentKey(studentId,workoutId,exercise.name)]||{})}}
function plannedSetCount(exercise){return Math.max(1,Number(exercise.setCount)||Number(String(exercise.sets||'').match(/^\s*(\d+)/)?.[1])||3)}
function plannedRepCount(exercise){return Math.max(1,Number(exercise.repCount)||Number(String(exercise.sets||'').match(/[×x]\s*(\d+)/i)?.[1])||12)}
function exercisePrescription(exercise){return `${plannedSetCount(exercise)} × ${repTarget(exercise)}`}
function plannedRestSeconds(exercise){const value=exercise?.restSeconds??parseInt(exercise?.rest,10);const seconds=Number(value);return Number.isFinite(seconds)&&seconds>=0?seconds:60}
const weekDays=[['mon','Segunda'],['tue','Terça'],['wed','Quarta'],['thu','Quinta'],['fri','Sexta'],['sat','Sábado'],['sun','Domingo']];
function getStudentSchedule(studentId){let plan=data.studentSchedule[studentId];if(!plan){plan=Object.fromEntries(weekDays.map(([day])=>[day,'rest']));const assigned=data.workouts.filter(w=>w.students.includes(studentId)).slice(0,6);const firstDay=(new Date().getDay()+6)%7;assigned.forEach((w,i)=>{plan[weekDays[(firstDay+i)%7][0]]=w.id});data.studentSchedule[studentId]=plan}else{const placed=new Set(Object.values(plan).filter(x=>x&&x!=='rest'));data.workouts.filter(w=>w.students.includes(studentId)&&!placed.has(w.id)).slice(0,6-placed.size).forEach(w=>{const slot=weekDays.find(([day])=>plan[day]==='rest');if(slot){plan[slot[0]]=w.id;placed.add(w.id)}});weekDays.forEach(([day])=>{if(!plan[day])plan[day]='rest'})}return plan}
function studentThemeMode(studentId=data.studentId){const mode=data.studentThemePreferences?.[studentId];return ['light','dark'].includes(mode)?mode:'system'}
function studentTheme(studentId=data.studentId){const mode=studentThemeMode(studentId);if(mode!=='system')return mode;return window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light'}
function setStudentThemeMode(studentId,mode){if(!['system','light','dark'].includes(mode))return;data.studentThemePreferences[studentId]=mode;save();render()}
function applyStudentTheme(studentId=data.studentId){document.body.classList.toggle('theme-dark',studentTheme(studentId)==='dark')}
function savedAppearance() {
 return Object.fromEntries(Object.entries(defaultBrand).map(([key, fallback]) => [key, data.brand[key] ?? fallback]));
}
function appearanceMatches(left, right) {
 return Object.keys(defaultBrand).every(key => ['color', 'secondary'].includes(key)
   ? left[key]?.toLowerCase() === right[key]?.toLowerCase()
   : left[key] === right[key]);
}
function getAppearanceDraft(){return appearanceDraft ||= savedAppearance()}
function hexRgb(hex){const h=String(hex||'').replace('#','');if(!/^[0-9a-f]{6}$/i.test(h))return[0,0,0];return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function luminance(hex){return hexRgb(hex).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0)}
function contrastRatio(a,b){const l=[luminance(a),luminance(b)].sort((x,y)=>y-x);return(l[0]+.05)/(l[1]+.05)}
function primaryTextColor(color,mode='auto'){if(mode==='dark')return'#111111';if(mode==='light')return'#ffffff';return contrastRatio(color,'#ffffff')>=contrastRatio(color,'#111111')?'#ffffff':'#111111'}
function isAppearanceDraftChanged(){const d=getAppearanceDraft();return !appearanceMatches(d,savedAppearance())}
function appearancePreviewBrand(draft, theme) {
 return brandMark(theme, draft, true);
}
function updateAppearanceDraft(patch){
 if ('color' in patch || 'secondary' in patch) root.querySelector('#secondary-results')?.replaceChildren();
 appearanceDraft={...getAppearanceDraft(),...patch};
 const draft=appearanceDraft;
 const formValues={
  '#brand-name':draft.name,
  '#coach-name':draft.coach,
  '#brand-color':draft.color,
  '#brand-secondary':draft.secondary,
  '#brand-color-hex':draft.color,
  '#brand-secondary-hex':draft.secondary,
  '#brand-text-mode':draft.textOnPrimary||'auto'
 };
 Object.entries(formValues).forEach(([selector,value])=>{
  const field=root.querySelector(selector);
  if(field&&field.value!==value)field.value=value;
 });
 root.querySelectorAll('[data-live-brand]').forEach(element=>element.innerHTML=appearancePreviewBrand(draft,appearancePreviewTheme));
 root.querySelectorAll('[data-live-frame]').forEach(frame=>{
  frame.style.setProperty('--live-accent',draft.color);
  frame.style.setProperty('--live-secondary',draft.secondary);
  frame.style.setProperty('--live-on-accent',primaryTextColor(draft.color,draft.textOnPrimary));
  frame.style.setProperty('--live-on-secondary',primaryTextColor(draft.secondary));
 });
 root.querySelectorAll('[data-logo-field]').forEach(input=>{
  const label=input.closest('label');
  if(label)label.firstChild.textContent=draft[input.dataset.logoField]?'Trocar arquivo':'Enviar arquivo';
  const clearButton=root.querySelector(`[data-clear-logo="${input.dataset.logoField}"]`);
  if(clearButton)clearButton.disabled=!draft[input.dataset.logoField];
 });
 const saveButton=root.querySelector('[data-action="save-brand"]');
 if(saveButton)saveButton.disabled=!isAppearanceDraftChanged();
 const restoreButton=root.querySelector('[data-action="restore-brand"]');
 if(restoreButton)restoreButton.disabled=appearanceMatches(draft,defaultBrand);
 const contrastDetails=root.querySelector('#contrast-check');
 if(contrastDetails){
  const wasOpen=contrastDetails.open;
  contrastDetails.outerHTML=contrastPanel(draft);
  const replacement=root.querySelector('#contrast-check');
  if(replacement)replacement.open=wasOpen;
 }
 renderExtractedSwatches();
}

function renderExtractedSwatches(){
 const container=root.querySelector('#extracted-swatches');
 if(!container)return;
 container.innerHTML=extractedPalette.length?paletteSwatches(extractedPalette):'<span class="form-hint">As cores detectadas aparecerão aqui.</span>';
 root.querySelector('[data-action="suggest-image"]')?.toggleAttribute('disabled',!extractedPalette.length);
 container.querySelectorAll('[data-swatch]').forEach((button,index)=>button.addEventListener('click',()=>{
  updateAppearanceDraft(index===0?{color:button.dataset.swatch}:{secondary:button.dataset.swatch});
 }));
}
function mixToward(hex, endpoint, amount) {
 const channels = hexRgb(hex).map(channel => Math.round(channel * (1 - amount) + endpoint * amount));
 return '#' + channels.map(value => value.toString(16).padStart(2, '0')).join('');
}

// The published verifier compares the original RGB channels to choose a direction.
// The actual contrast check uses normalized sRGB through contrastRatio().
function verifierBrightness(hex) {
 return hexRgb(hex).reduce((sum, value, index) => {
   const linear = value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
   return sum + linear * [0.2126, 0.7152, 0.0722][index];
 }, 0);
}
function secondarySuggestions(primary, secondary, target = 4.5) {
 if (contrastRatio(primary, secondary) >= target) return [secondary];
 const endpoint = verifierBrightness(primary) > verifierBrightness(secondary) ? 0 : 255;
 let low = 0, high = 1, boundary;
 for (let iteration = 0; iteration < 30; iteration++) {
   const amount = (low + high) / 2;
   const candidate = mixToward(secondary, endpoint, amount);
   if (contrastRatio(primary, candidate) >= target) {
     high = amount;
     boundary = candidate;
   } else {
     low = amount;
   }
 }
 if (!boundary) return [];
 const suggestions = [boundary];
 for (let step = 0; step < 5; step++) {
   suggestions.push(mixToward(suggestions.at(-1), endpoint, 0.05));
 }
 return [...new Set(suggestions)];
}
function secondaryForSingleColor(primary) {
 const seed = contrastRatio(primary, '#ffffff') >= 4.5 ? primary : mixToward(primary, 0, 0.05);
 return secondarySuggestions(primary, seed)[0];
}
function contrastPanel(d){const on=primaryTextColor(d.color,d.textOnPrimary),checks=[['Texto principal · claro','#111111','#ffffff'],['Texto auxiliar · claro','#707072','#ffffff'],['Texto principal · escuro','#f4f4f4','#111111'],['Texto auxiliar · escuro','#aaaaaa','#111111'],['Texto do botão primário',on,d.color],['Cor primária · tema claro',d.color,'#ffffff'],['Cor secundária · texto escuro',primaryTextColor(d.secondary,'auto'),d.secondary],['Foco · tema claro','#111111','#ffffff']].map(([label,fg,bg])=>({label,ratio:contrastRatio(fg,bg)}));const pass=checks.filter(c=>c.ratio>=4.5).length,failed=pass<checks.length;return `<details class="appearance-accessibility" id="contrast-check" ${failed?'open':''}><summary><span>Acessibilidade e contraste</span><b class="contrast-badge ${failed?'fail':''}">${pass}/${checks.length} AA</b>${icon('chevron-down','summary-chevron')}</summary><div class="contrast-list">${checks.map(c=>`<div class="contrast-row"><span>${c.label}</span><strong class="${c.ratio>=4.5?'pass':'fail'}">${c.ratio.toFixed(2)}:1 ${c.ratio>=4.5?'AA':'Revisar'}</strong></div>`).join('')}<p>Para texto, contraste AA exige pelo menos 4,5:1. O modo automático escolhe preto ou branco para a cor primária.</p></div></details>`}
function paletteSwatches(colors){return colors.map((c,i)=>`<button type="button" class="extracted-swatch" data-swatch="${esc(c)}" title="Usar ${esc(c)}" style="--swatch:${esc(c)}"><span></span><code>${esc(c)}</code><small>${i===0?'Primária':'Secundária'}</small></button>`).join('')}
async function extractPalette(file){if(!file||!file.type.startsWith('image/'))throw new Error('Escolha uma imagem válida.');if(file.size>5*1024*1024)throw new Error('A imagem pode ter até 5 MB.');const bitmap=await createImageBitmap(file),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),scale=Math.min(1,120/Math.max(bitmap.width,bitmap.height));canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();const data=ctx.getImageData(0,0,canvas.width,canvas.height).data,buckets=new Map();for(let i=0;i<data.length;i+=16){const alpha=data[i+3];if(alpha<170)continue;let r=data[i],g=data[i+1],b=data[i+2];const hi=Math.max(r,g,b),lo=Math.min(r,g,b);if(hi>244&&hi-lo<24)continue;if(hi<28)continue;r=Math.round(r/24)*24;g=Math.round(g/24)*24;b=Math.round(b/24)*24;const key=[r,g,b].map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');buckets.set(key,(buckets.get(key)||0)+1)}const colors=[...buckets].sort((a,b)=>b[1]-a[1]).slice(0,8).map(([hex])=>`#${hex}`);if(!colors.length)throw new Error('Não encontrei cores úteis nessa imagem.');const distinct=colors.filter((c,i)=>i===0||contrastRatio(c,colors[0])>1.15);return[colors[0],distinct[1]||secondaryForSingleColor(colors[0])].filter(Boolean)}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function alpeWordmark(dark) {
 return dark ? 'Assets/Logo%20horizontal%20White.png' : 'Assets/Logo%20Horizontal%20Dark.png';
}
function brandSignature(dark) {
 return `<span class="brand-signature">desenvolvido por <img src="${alpeWordmark(dark)}" alt="Alpe"></span>`;
}
function brandMark(theme = 'light', brand = data.brand, preview = false) {
 const dark = theme === 'dark';
 const customLogo = dark ? brand.logoDark || brand.logo : brand.logo;
 const src = customLogo || alpeWordmark(dark);
 const classes = preview ? ['mini-live-logo-image'] : ['brand-mark', customLogo ? 'custom-brand-logo' : 'default-brand-logo'];
 if (dark && customLogo && !brand.logoDark) classes.push('custom-logo-light-backplate');
 const image = `<img class="${classes.join(' ')}" src="${esc(src)}" alt="${customLogo ? esc(brand.name || 'Personal') : 'Alpe'}">`;
 return customLogo ? image + brandSignature(dark) : image;
}
function showSkeleton(mode='coach'){
 const student=mode==='student'||(mode==='auto'&&data.studentMode);
 root.innerHTML=student?`<div class="student-app skeleton-screen" aria-busy="true"><div class="student-frame"><header class="student-header"><span class="skeleton-block sk-brand"></span><span class="skeleton-block sk-avatar"></span></header><div class="student-greeting"><span class="skeleton-block sk-caption"></span><span class="skeleton-block sk-title"></span></div><div class="skeleton-block sk-hero"></div><div class="student-section"><span class="skeleton-block sk-subtitle"></span><span class="skeleton-block sk-row"></span><span class="skeleton-block sk-row"></span></div><nav class="bottom-nav"><span class="skeleton-block sk-tab"></span><span class="skeleton-block sk-tab"></span><span class="skeleton-block sk-tab"></span><span class="skeleton-block sk-tab"></span></nav></div></div>`:`<div class="app-shell coach-skeleton" aria-busy="true"><aside class="sidebar"><span class="skeleton-block sk-logo"></span><span class="skeleton-block sk-side"></span><span class="skeleton-block sk-side"></span><span class="skeleton-block sk-side"></span><span class="skeleton-block sk-side"></span></aside><main class="main-area"><header class="topbar"><span class="skeleton-block sk-caption"></span><span class="skeleton-block sk-avatar"></span></header><section class="content"><span class="skeleton-block sk-caption"></span><span class="skeleton-block sk-title"></span><span class="skeleton-block sk-copy"></span><div class="sk-grid"><span class="skeleton-block sk-stat"></span><span class="skeleton-block sk-stat"></span><span class="skeleton-block sk-stat"></span><span class="skeleton-block sk-stat"></span></div><div class="sk-grid sk-lower"><span class="skeleton-block sk-panel"></span><span class="skeleton-block sk-panel"></span></div></section></main></div>`;
}
function renderAfterSkeleton(mode='auto',callback=render,delay=280){showSkeleton(mode);window.setTimeout(callback,delay)}
function setStudentTab(tab){data.studentTab=tab;save();renderAfterSkeleton('student',render)}
function navigateStudentMode(studentId){data.studentMode=true;if(studentId)data.studentId=studentId;data.studentTab='Início';save();renderAfterSkeleton('student',render)}
const videoDbPromise=typeof indexedDB==='undefined'?Promise.resolve(null):new Promise((resolve,reject)=>{const request=indexedDB.open('alpe-demo-media',1);request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('clips'))request.result.createObjectStore('clips')};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)});
async function saveLocalVideo(file){const db=await videoDbPromise;if(!db)throw new Error('Este navegador não oferece armazenamento local de vídeo.');const id=`clip-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;await new Promise((resolve,reject)=>{const tx=db.transaction('clips','readwrite');tx.objectStore('clips').put(file,id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});return id}
async function localVideoUrl(id){if(videoUrls.has(id))return videoUrls.get(id);const db=await videoDbPromise;if(!db)return '';const blob=await new Promise((resolve,reject)=>{const req=db.transaction('clips','readonly').objectStore('clips').get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});if(!blob)return '';const url=URL.createObjectURL(blob);videoUrls.set(id,url);return url}
const videoUrls=new Map();
function setPage(page){if(data.page===page)return;data.page=page;save();renderAfterSkeleton(data.studentMode?'student':'coach',render)}
function navigateCoachPage(page){if(data.page==='Identidade visual'&&page!==data.page)appearanceDraft=null;if(page==='Acompanhamento'){data.trackingStudentConfirmed=false;data.selectedTrackingStudent=''}if(data.page===page&&page!=='Acompanhamento')return;data.page=page;save();renderAfterSkeleton('coach',render)}
function applyBrandTokens(){
 const primary=data.brand.color||defaultBrand.color,secondary=data.brand.secondary||defaultBrand.secondary,onPrimary=primaryTextColor(primary,data.brand.textOnPrimary||'auto'),darkAccent=`#${hexRgb(primary).map(value=>Math.round(value*.46).toString(16).padStart(2,'0')).join('')}`;
 const tokens={'--green':primary,'--green-dark':document.body.classList.contains('theme-dark')?'color-mix(in srgb,'+primary+' 65%,white)':darkAccent,'--brand-lime':primary,'--brand-on-primary':onPrimary,'--brand-secondary':secondary,'--brand-graphite':secondary,'--nav':secondary,'--on-secondary':primaryTextColor(secondary),'--p':primary};
 // Keep a light secondary as chosen, or lift a dark secondary against the dark card.
 tokens['--stat-icon-dark'] = contrastRatio(secondary, '#191a1e') >= 3
   ? secondary : mixToward(secondary, 255, 0.55);
 document.querySelector('meta[name="theme-color"]').content=primary;
 [document.documentElement,document.body].forEach(element=>Object.entries(tokens).forEach(([name,value])=>element.style.setProperty(name,value)));
}
const sessionKey = 'alpe-demo-session';
const coachDemoEmail = 'personal@example.com';
let signedInAs = sessionStorage.getItem(sessionKey);
let loginRole = 'coach';

function render() {
 if (signedInAs !== 'coach' && !studentBy(signedInAs)) {
   renderLogin();
   return;
 }
 if (signedInAs !== 'coach') {
   data.studentMode = true;
   data.studentId = signedInAs;
 }
 if (data.studentMode) {
   applyStudentTheme();
   applyBrandTokens();
   const student=studentBy(data.studentId);
   if (signedInAs!=='coach' && student && !student.intake) firstIntake(student);
   else renderStudent();
   return;
 }
 document.body.classList.toggle('theme-dark',data.theme === 'dark');
 applyBrandTokens();
 renderCoach();
}
const indicationCategories = ['Suplementos', 'Nutricionistas', 'Fisioterapia', 'Equipamentos', 'Materiais de apoio', 'Outras indicações'];
const allStudentsAudience = '*';

function indicationLink(value) {
 try {
   const url = new URL(value);
   return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
 } catch { return ''; }
}

function indicationsPage(student) {
 const coachView = !student;
 const items = data.indications.filter(item => coachView || item.audience === allStudentsAudience || item.audience === student.id);
 const groups = indicationCategories.map(category => {
   const cards = items.filter(item => item.category === category).map(item => {
     const audience = item.audience === allStudentsAudience ? 'Todos os alunos' : studentBy(item.audience)?.name || 'Aluno removido';
     const link = indicationLink(item.link);
     return `<article class="indication-card">
       <h3>${esc(item.title)}</h3>
       ${coachView ? `<small>Para ${esc(audience)}</small>` : ''}
       ${item.note ? `<p>${esc(item.note)}</p>` : ''}
       <div class="indication-actions">
         ${link ? `<a class="text-link" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Abrir link ${icon('external-link')}</a>` : ''}
         ${coachView ? `<button class="outline-btn" data-edit-indication="${esc(item.id)}">Editar</button>` : ''}
       </div>
     </article>`;
   });
   return cards.length ? `<section class="indication-group" data-indication-group="${esc(category)}"><h2>${esc(category)}</h2><div class="indication-grid">${cards.join('')}</div></section>` : '';
 }).join('');
 return `<div class="indications-page ${coachView ? '' : 'student-indications'}">
   <div class="page-heading"><div><h1>Indicações</h1><p>${coachView ? 'Compartilhe produtos, profissionais e materiais com seus alunos.' : 'Recomendações do seu personal para você.'}</p></div>
   ${coachView ? `<button class="primary-btn" data-new-indication>${icon('plus','button-icon')} Nova indicação</button>` : ''}</div>
   ${groups || `<div class="panel indication-empty">${coachView ? 'Cadastre a primeira indicação e escolha quem poderá vê-la.' : 'Quando seu personal compartilhar uma indicação com você, ela aparecerá aqui.'}</div>`}
 </div>`;
}

function indicationEditor(existing) {
 const record = existing || {};
 const options = (pairs, selected) => pairs.map(([value, label]) =>
   `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(label)}</option>`).join('');
 const audienceOptions = [[allStudentsAudience,'Todos os alunos'], ...data.students.map(student => [student.id,student.name])];
 showModal(`<div class="modal-head"><h2 id="indication-heading">${existing ? 'Editar indicação' : 'Nova indicação'}</h2>
   <button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div>
   <form id="indication-form">
   <div class="field"><label for="indication-title">Nome do produto, profissional ou material</label>
   <input id="indication-title" name="title" required value="${esc(record.title || '')}"></div>
   <div class="field-row"><div class="field"><label for="indication-category">Categoria</label>
   <select id="indication-category" name="category" required><option value="">Selecione</option>${options(indicationCategories.map(c=>[c,c]),record.category)}</select></div>
   <div class="field"><label for="indication-audience">Indicar para</label><select id="indication-audience" name="audience" required>
   <option value="">Selecione quem vai receber</option>${options(audienceOptions,record.audience)}</select></div></div>
   <div class="field"><label for="indication-note">Observação (opcional)</label><textarea id="indication-note" name="note" rows="3">${esc(record.note || '')}</textarea></div>
   <div class="field"><label for="indication-link">Link (opcional)</label><input type="url" id="indication-link" name="link" placeholder="https://" value="${esc(record.link || '')}"></div>
   <div class="modal-foot">${existing ? '<button type="button" class="danger-btn" data-remove-indication>Excluir</button>' : ''}
   <button type="button" class="outline-btn" data-close>Cancelar</button><button type="submit" class="primary-btn">Salvar indicação</button></div></form>`);
 const form = document.querySelector('#indication-form');
 form.closest('[role="dialog"]').setAttribute('aria-labelledby','indication-heading');
 form.elements.title.focus();
 form.oninput = event => event.target.setCustomValidity?.('');
 function persist(items, message) {
   const next = {...data, indications:items};
   try { localStorage.setItem(demoStorageKey,JSON.stringify(next)); }
   catch { toast('Não foi possível salvar neste navegador.'); return; }
   data = next;
   closeModal(); render(); toast(message);
 }
 form.onsubmit = event => {
   event.preventDefault();
   const title = form.elements.title.value.trim(), link = form.elements.link.value.trim();
   if (!title) form.elements.title.setCustomValidity('Informe um nome.');
   if (link && !indicationLink(link)) form.elements.link.setCustomValidity('Use um endereço iniciado por https:// ou http://.');
   if (!form.reportValidity()) return;
   const item = {id:record.id || (globalThis.crypto?.randomUUID?.() ?? 'ind-' + Date.now() + '-' + Math.random().toString(36).slice(2)), title, category:form.elements.category.value,
     audience:form.elements.audience.value, note:form.elements.note.value.trim(), link:indicationLink(link)};
   persist(existing ? data.indications.map(old=>old.id===item.id ? item : old) : [item,...data.indications], 'Indicação salva');
 };
 form.querySelector('[data-remove-indication]')?.addEventListener('click', () => {
   if (confirm('Excluir esta indicação da lista do personal e dos alunos?')) {
     persist(data.indications.filter(item=>item.id!==record.id), 'Indicação excluída');
   }
 });
}

function coachNavIcon(name){const icons={'Visão geral':'layout-dashboard','Alunos':'users-round','Treinos':'dumbbell','Acompanhamento':'chart-no-axes-combined','Feedbacks':'message-square-more','Identidade visual':'palette','Indicações':'bookmark','Financeiro':'wallet','Perfil':'user-round','Visão do aluno':'smartphone'};return icon(icons[name]||'circle','lucide-nav-icon')}
function coachMobileNav(pages, page) {
 const primary = pages.slice(0,4);
 const labels = {'Visão geral':'Início','Acompanhamento':'Evolução'};
 const current = page === 'Editor de treino' ? 'Treinos' : page;
 const tabs = primary.map(name=>`<button data-page="${name}" ${name===current?'class="active" aria-current="page"':''}><span class="mobile-nav-icon">${coachNavIcon(name)}</span><small>${labels[name]||name}</small></button>`);
 const more = [...pages.slice(4),'Perfil'];
 tabs.push(`<button data-more-nav aria-haspopup="dialog" ${more.includes(current)?'class="active"':''}><span class="mobile-nav-icon">${icon('ellipsis','lucide-nav-icon')}</span><small>Mais</small></button>`);
 return `<nav class="coach-mobile-nav" aria-label="Navegação do personal">${tabs.join('')}</nav>
 <dialog class="more-nav-dialog" aria-label="Mais opções"><div class="modal-head"><h2>Mais opções</h2><button class="icon-btn" aria-label="Fechar" data-dismiss-more>${icon('x')}</button></div>
 ${more.map(name=>`<button data-more-page="${name}" ${name===current?'aria-current="page"':''}>${coachNavIcon(name)} ${name==='Perfil'?'Perfil do personal':name}</button>`).join('')}</dialog>`;
}
function renderCoach(){
 document.title=`${data.brand.name} — Painel do personal`;
 const page=data.page;
 const nav=['Visão geral','Alunos','Treinos','Acompanhamento','Feedbacks','Indicações','Financeiro','Identidade visual'];
 const pageContent=page==='Visão geral'?dashboard():page==='Alunos'?studentsPage():page==='Treinos'?workoutsPage():page==='Acompanhamento'?trackingPage():page==='Feedbacks'?feedbackPage():page==='Indicações'?indicationsPage():page==='Financeiro'?financePage():page==='Perfil'?coachProfilePage():page==='Perfil do aluno'?studentHistoryPage():page==='Editor de treino'?workoutEditorPage():settingsPage();
 const navItem=name=>`<button class="nav-item ${(page===name||(page==='Editor de treino'&&name==='Treinos'))?'active':''}" data-page="${name}"><span class="nav-icon">${coachNavIcon(name)}</span>${name==='Feedbacks'&&data.feedback.some(feedback=>!feedback.reviewed)?`${name}<span class="nav-badge">${data.feedback.filter(feedback=>!feedback.reviewed).length}</span>`:name}</button>`;
 root.innerHTML=`<div class="app-shell"><aside class="sidebar"><div class="brand">${brandMark(primaryTextColor(data.brand.secondary)==='#ffffff'?'dark':'light')}</div><div class="nav-label">Menu principal</div><nav class="nav-list">${nav.map(navItem).join('')}</nav><div class="side-bottom"><div class="nav-label">Sua conta</div><button class="nav-item" data-page="Perfil"><span class="nav-icon">${coachNavIcon('Perfil')}</span>Perfil do personal</button><button class="nav-item" data-action="student-mode"><span class="nav-icon">${coachNavIcon('Visão do aluno')}</span>Visão do aluno</button><div class="coach-card"><div class="avatar">${initials(data.brand.coach||'Personal')}</div><div><div class="coach-name">${esc(data.brand.coach||'Personal')}</div><div class="coach-role">Personal trainer</div></div></div></div></aside><main class="main-area"><header class="topbar"><div class="mobile-topbar">${brandMark(data.theme==='dark'?'dark':'light')}</div><div class="crumb">Workspace <span style="margin:0 7px">/</span> <strong>${esc(page)}</strong></div><div class="top-actions"><button class="soft-btn" data-action="student-mode"><span class="nav-icon">${coachNavIcon('Visão do aluno')}</span>Ver como aluno</button><button class="icon-btn" data-action="theme" aria-label="Alternar tema">${data.theme==='dark'?appIcon('sun'):appIcon('moon')}</button><button class="top-avatar" data-page="Perfil" aria-label="Abrir perfil do personal">${initials(data.brand.coach||'Personal')}</button></div></header><section class="content">${pageContent}</section></main>${coachMobileNav(nav,page)}</div>`;
 wireCommon();
}
function appIcon(name){const icons={clock:'clock-3',list:'list',hourglass:'hourglass',check:'circle-check',sun:'sun',moon:'moon',scale:'scale',activity:'activity',trendingUp:'trending-up',percent:'percent',edit:'pencil',more:'ellipsis',play:'play'};return icon(icons[name]||'circle')}
function weeklyStudentFrequency(){const days=weekDateEntries().filter(day=>day.date<=localDateKey());let planned=0,attended=0;data.students.filter(student=>student.status==='Ativo').forEach(student=>{const schedule=getStudentSchedule(student.id),records=data.attendanceRecords?.[student.id]||{};days.forEach(({day,date})=>{if(schedule[day]&&schedule[day]!=='rest'){planned++;if(records[date]?.status==='attended')attended++}})});return planned?Math.round(attended/planned*100):null}
const defaultOverviewPhrase = 'Força em cada repetição.';
function editOverviewPhrase() {
 const editButton = root.querySelector('[data-action="edit-overview-phrase"]');
 showModal(`<div class="modal-head">
   <h2 id="phrase-title">Editar frase da visão geral</h2>
   <button type="button" class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button>
 </div>
 <form id="overview-phrase-form">
   <div class="field"><label for="overview-phrase">Frase do card</label>
   <textarea id="overview-phrase" rows="3" required></textarea></div>
   <div class="modal-foot"><button type="button" class="outline-btn" data-close>Cancelar</button>
   <button class="primary-btn" type="submit">Salvar frase</button></div>
 </form>`);
 const form = document.querySelector('#overview-phrase-form');
 const dialog = form.closest('[role="dialog"]');
 const field = form.querySelector('textarea');
 dialog.setAttribute('aria-labelledby', 'phrase-title');
 field.value = data.overviewPhrase || defaultOverviewPhrase;
 field.focus();
 field.select();
 dialog.addEventListener('keydown', event => {
   if (event.key === 'Escape') { closeModal(); editButton.focus(); }
 });
 dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => editButton.focus()));
 field.addEventListener('input', () => field.setCustomValidity(''));
 form.addEventListener('submit', event => {
   event.preventDefault();
   const phrase = field.value.trim();
   if (!phrase) {
     field.setCustomValidity('Escreva uma frase para salvar.');
     field.reportValidity();
     return;
   }
   try {
     const next = {...data, overviewPhrase:phrase};
     localStorage.setItem(demoStorageKey, JSON.stringify(next));
     data = next;
   } catch {
     toast('Não foi possível salvar a frase neste navegador.');
     return;
   }
   closeModal();
   render();
   root.querySelector('[data-action="edit-overview-phrase"]').focus();
   toast('Frase salva');
 });
}
function dashboard(){const scheduledSessions=data.students.filter(student=>student.status==='Ativo')
 .reduce((count,student)=>count+Object.values(getStudentSchedule(student.id)).filter(id=>id!=='rest').length,0);
 const frequency=weeklyStudentFrequency(),todayLabel=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'2-digit',month:'long'}).format(new Date());return `<div class="dashboard-overview"><div class="page-heading"><div><div class="eyebrow">${todayLabel}</div><h1>Bom dia, ${esc((data.brand.coach||'Personal').split(' ')[0])}</h1><p>Acompanhe o ritmo dos seus alunos e organize os próximos treinos.</p></div><div class="heading-actions"><button class="outline-btn" data-action="new-student">${icon('plus','button-icon')} Novo aluno</button><button class="primary-btn" data-action="new-workout">${icon('plus','button-icon')} Criar treino</button></div></div><section class="overview-banner"><div class="overview-phrase"><strong${data.overviewPhrase?' class="custom-phrase"':''}>${esc(data.overviewPhrase || defaultOverviewPhrase)}</strong><button type="button" class="edit-overview-phrase" data-action="edit-overview-phrase" aria-label="Editar frase da visão geral" title="Editar frase">${icon('pencil')}</button></div><span>${scheduledSessions} sessões esta semana</span></section><div class="stats-grid"><div class="stat-card"><div class="stat-top">Alunos ativos <span class="stat-icon"><i data-lucide="users-round" class="stat-lucide-icon" aria-hidden="true"></i></span></div><div class="stat-value">${activeCount()}</div><div class="stat-note">${data.students.length} alunos cadastrados</div></div><div class="stat-card"><div class="stat-top">Treinos criados <span class="stat-icon"><i data-lucide="dumbbell" class="stat-lucide-icon" aria-hidden="true"></i></span></div><div class="stat-value">${data.workouts.length}</div><div class="stat-note">${data.workouts.reduce((a,w)=>a+w.exercises.length,0)} exercícios no total</div></div><div class="stat-card"><div class="stat-top">Treinos esta semana <span class="stat-icon"><i data-lucide="calendar-check" class="stat-lucide-icon" aria-hidden="true"></i></span></div><div class="stat-value">${scheduledSessions}</div><div class="stat-note">Sessões agendadas para alunos ativos</div></div><div class="stat-card"><div class="stat-top">Frequência média dos alunos <span class="stat-icon"><i data-lucide="chart-column-increasing" class="stat-lucide-icon" aria-hidden="true"></i></span></div><div class="stat-value">${frequency===null?'—':`${frequency}%`}</div><div class="stat-note">Presenças nesta semana · alunos ativos</div></div></div>${dashboardFinanceCard()}${expiryPanel()}<div class="dashboard-grid"><article class="panel"><div class="panel-header"><div class="panel-title">Seus alunos</div><button class="text-link" data-page="Alunos">Ver todos</button></div><div class="student-list">${data.students.slice(0,4).map(s=>`<div class="student-row"><div class="avatar ${s.color}">${esc(s.initials||initials(s.name))}</div><div class="student-details"><strong>${esc(s.name)}</strong><span>${esc(s.workout||'Sem treino atribuído')}</span></div><span class="tag ${s.status==='Inativo'?'status-inactive':'status-active'}">${s.status}</span><button class="small-action edit-icon-btn" data-edit-student="${s.id}" aria-label="Editar ${esc(s.name)}" title="Editar aluno"><i data-lucide="pencil" class="ui-icon" aria-hidden="true"></i></button></div>`).join('')}</div></article><article class="panel"><div class="panel-header"><div class="panel-title">Treinos recentes</div><button class="text-link" data-page="Feedbacks">Ver registros</button></div>${recentTrainingCards()}</article></div></div>`}
function recentTrainingCards(){const sessions=[];Object.entries(data.attendanceRecords||{}).forEach(([studentId,records])=>Object.entries(records||{}).forEach(([date,entry])=>{if(entry.status!=='attended')return;const student=studentBy(studentId),workout=workoutBy(entry.workoutId);if(!student||!workout)return;const logs=Object.entries(data.exerciseLogs||{}).filter(([key,value])=>key.startsWith(`${studentId}|${workout.id}|`)&&value.date===date).map(([,value])=>value);sessions.push({student,workout,date,logs})}));sessions.sort((a,b)=>b.date.localeCompare(a.date));if(!sessions.length)return '<div class="chart-empty">As presenças e treinos concluídos aparecerão aqui.</div>';return `<div class="recent-session-strip">${sessions.slice(0,8).map(session=>`<article class="recent-session-card"><div class="recent-session-letter">${session.workout.name.match(/Treino\s+([A-Z])/i)?.[1]||'T'}</div><div class="recent-session-top"><span class="tag status-active">Compareceu</span><time>${formatDate(session.date)}</time></div><strong>${esc(session.student.name)}</strong><span class="recent-session-workout">${esc(session.workout.name)}</span><div class="recent-session-details"><b>${session.logs.length?'Execução registrada':'Treino do plano'}</b>${session.logs.length?session.logs.map(log=>`<span>${esc(log.exercise||'Exercício')}: ${(log.sets||[]).filter(set=>set.done).length} séries · ${[...new Set((log.sets||[]).filter(set=>set.done).map(set=>set.weight).filter(Boolean))].map(weight=>`${esc(weight)} kg`).join(' / ')||'carga não informada'}</span>`).join(''):`<span>${session.workout.exercises.map(exercise=>esc(exercise.name)).join(' · ')}</span>`}</div><div class="recent-session-footer">${session.logs.length} exercício${session.logs.length===1?'':'s'} com séries registradas</div></article>`).join('')}</div>`}
function money(value){return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(Number(value)||0)}
function studentMonthlyFee(student){
 const hourly=Number(student.hourlyRate)||0,weeklySessions=Number(student.weeklyFrequency)||0,onlineRate=Number(student.onlineMonthlyRate)||0;
 if(student.modality==='Online')return onlineRate;
 const inPersonMonthly=hourly*weeklySessions*4;
 return student.modality==='Híbrido'?inPersonMonthly+onlineRate:inPersonMonthly;
}
function financeDueDate(student,month){
 const [year,monthNumber]=month.split('-').map(Number),lastDay=new Date(year,monthNumber,0).getDate(),day=Math.min(Math.max(1,Number(student.paymentDay)||5),lastDay);
 return `${year}-${String(monthNumber).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}
function financeEntries(month){
 const today=localDateKey();
 return data.students.filter(student=>student.status==='Ativo').map(student=>{
  const key=`${student.id}|${month}`,payment=data.financePayments[key],amount=Number.isFinite(Number(payment?.amount))&&payment?.amount!==undefined?Number(payment.amount):studentMonthlyFee(student);
  if(amount<=0)return null;
  const dueDate=payment?.dueDate||financeDueDate(student,month),status=payment?.status==='paid'?'paid':dueDate<today?'overdue':dueDate===today?'today':'upcoming';
  return{student,key,month,amount,dueDate,status,paymentDay:Number(student.paymentDay)||5};
 }).filter(Boolean).sort((a,b)=>a.dueDate.localeCompare(b.dueDate)||a.student.name.localeCompare(b.student.name));
}
function formatFinanceDate(date){return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T12:00:00Z`))}
function whatsappReminderLink(entry){
 const digits=String(entry.student.whatsapp||'').replace(/\D/g,'');
 if(digits.length<10||digits.length>13)return'';
 const number=digits.startsWith('55')?digits:`55${digits}`;
 const pix=data.brand.pixKey?`\n\nPix: ${data.brand.pixKey}${data.brand.pixBank?`\nBanco: ${data.brand.pixBank}`:''}${data.brand.pixHolder?`\nTitular: ${data.brand.pixHolder}`:''}`:'';
 const message=`Olá, ${entry.student.name.split(' ')[0]}! Passando para lembrar do pagamento do acompanhamento no valor de ${money(entry.amount)}, com vencimento em ${formatFinanceDate(entry.dueDate)}.${pix}\n\nSe já realizou o pagamento, pode desconsiderar esta mensagem. Obrigado!`;
 return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
let selectedFinanceDate = '';
function financePage(){
 const month=data.financeMonth||localDateKey().slice(0,7),[year,monthNumber]=month.split('-').map(Number),entries=financeEntries(month),paid=entries.filter(entry=>entry.status==='paid'),overdue=entries.filter(entry=>entry.status==='overdue'),{paidTotal,pendingTotal}=financeSummary(entries),monthTotal=entries.reduce((sum,entry)=>sum+entry.amount,0),firstOffset=(new Date(year,monthNumber-1,1).getDay()+6)%7,daysInMonth=new Date(year,monthNumber,0).getDate(),calendar=[...Array(firstOffset).fill(null),...Array.from({length:daysInMonth},(_,index)=>index+1)],today=localDateKey(),weekdayHeaders=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
 const monthLabel=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric'}).format(new Date(year,monthNumber-1,1));
 const paymentByDay=entries.reduce((groups,entry)=>{const day=Number(entry.dueDate.slice(-2));(groups[day]||(groups[day]=[])).push(entry);return groups},{});
 const selected = selectedFinanceDate.startsWith(month + '-') ? selectedFinanceDate : '';
 const visibleEntries = selected ? entries.filter(entry => entry.dueDate === selected) : entries;
 const calendarCells = calendar.map(day => {
   if (!day) return '<div class="payment-day-empty" aria-hidden="true"></div>';
   const date = month + '-' + String(day).padStart(2,'0');
   const payments = paymentByDay[day] || [];
   const statuses = [...new Set(payments.map(payment => payment.status))];
   const label = formatFinanceDate(date) + ' · ' + payments.length + (payments.length === 1 ? ' cobrança' : ' cobranças');
   const charges = payments.map(({student, amount, status}) => `
     <button type="button" class="finance-event ${status}" data-finance-open="${esc(student.id)}">
       <strong>${esc(student.name)}</strong><small>${money(amount)}</small>
     </button>`).join('');
   return `<div class="payment-day-cell">
     <button type="button" class="payment-day" data-payment-date="${date}" aria-pressed="${selected === date}" ${date === today ? 'aria-current="date"' : ''} aria-label="${esc(label)}">
       <span class="payment-day-number">${day}</span>
       <span class="payment-day-dots" aria-hidden="true">${statuses.map(status => `<i class="finance-dot ${status}"></i>`).join('')}</span>
     </button>
     ${charges ? `<div class="payment-day-charges">${charges}</div>` : ''}
   </div>`;
 }).join('');
 const statusLabel={paid:'Recebido',overdue:'Atrasado',today:'Vence hoje',upcoming:'A vencer'};
 return `<div class="page-heading"><div><div class="eyebrow">GESTÃO DO PERSONAL</div><h1>Financeiro</h1><p>Pagamentos previstos e vencidos dos alunos ativos.</p></div><div class="heading-actions">${!data.brand.pixKey||!data.brand.pixBank||!data.brand.pixHolder?`<button class="outline-btn" data-page="Perfil">Configurar dados Pix</button>`:`<span class="tag gray">Pix configurado</span>`}</div></div><div class="stats-grid finance-summary"><div class="stat-card"><div class="stat-top">Previsto no mês</div><div class="stat-value">${money(monthTotal)}</div><div class="stat-note">${entries.length} cobranças configuradas</div></div><div class="stat-card"><div class="stat-top">Recebido</div><div class="stat-value">${money(paidTotal)}</div><div class="stat-note">${paid.length} pagamentos marcados</div></div><div class="stat-card"><div class="stat-top">Em aberto</div><div class="stat-value">${money(pendingTotal)}</div><div class="stat-note">Inclui valores a vencer</div></div><div class="stat-card"><div class="stat-top">Atrasados</div><div class="stat-value">${overdue.length}</div><div class="stat-note">${money(overdue.reduce((sum,entry)=>sum+entry.amount,0))} pendentes</div></div></div><section class="panel finance-list-panel finance-calendar-list-panel"><div class="panel-header"><div><div class="panel-title">Calendário de pagamentos</div></div></div>
 <div class="payment-calendar-toolbar"><input id="finance-month" type="month" value="${month}" aria-label="Escolher mês do calendário">
 <div class="finance-month-picker"><button class="outline-btn" type="button" data-finance-month-step="-1" aria-label="Mês anterior">${icon('chevron-left','button-icon')}</button>
 <button class="outline-btn" type="button" data-finance-today>Hoje</button>
 <button class="outline-btn" type="button" data-finance-month-step="1" aria-label="Próximo mês">${icon('chevron-right','button-icon')}</button></div></div><div class="finance-calendar-grid">${weekdayHeaders.map(day=>`<div class="finance-weekday">${day}</div>`).join('')}${calendarCells}</div><div class="finance-legend"><span><i class="finance-dot upcoming"></i>A vencer</span><span><i class="finance-dot overdue"></i>Atrasado</span><span><i class="finance-dot paid"></i>Recebido</span><span><i class="finance-dot today"></i>Vence hoje</span></div><div class="finance-combined-list"><div class="panel-header"><div><div class="panel-title">${selected ? "Cobranças de " + formatFinanceDate(selected) : "Cobranças do mês"}</div><div class="stat-note" style="margin-top:4px">Abra um pagamento para confirmar o recebimento ou enviar uma cobrança.</div></div>${selected ? '<button type="button" class="text-link" data-finance-all>Ver mês inteiro</button>' : ''}</div>${visibleEntries.length?`<div class="finance-list">${visibleEntries.map(entry=>`<article class="finance-payment-row"><div class="finance-due-day ${entry.status}"><strong>${entry.dueDate.slice(-2)}</strong><small>${new Intl.DateTimeFormat('pt-BR',{month:'short',timeZone:'UTC'}).format(new Date(`${entry.dueDate}T12:00:00Z`)).replace('.','')}</small></div><button type="button" class="finance-student" data-finance-open="${esc(entry.student.id)}" aria-label="Ver pagamento previsto de ${esc(entry.student.name)}"><strong>${esc(entry.student.name)}</strong><span>${esc(entry.student.modality||'Presencial')} · vence ${formatFinanceDate(entry.dueDate)}</span></button><div class="finance-amount"><strong>${money(entry.amount)}</strong><span class="finance-status ${entry.status}">${statusLabel[entry.status]}</span></div></article>`).join('')}</div>`:selected ? '<div class="finance-empty">Nenhuma cobrança prevista para este dia.</div>' :`<div class="finance-empty"><strong>Nenhuma cobrança configurada para ${esc(monthLabel)}.</strong><span>Edite um aluno ativo e informe o valor mensal e o dia de vencimento.</span><button class="outline-btn" data-page="Alunos">Abrir alunos</button></div>`}</div></section><p class="finance-disclaimer">A cobrança presencial é estimada com quatro semanas por mês. Alunos híbridos somam a mensalidade online ao valor das aulas presenciais.</p>`;
}
function coachProfilePage(){return `<div class="page-heading"><div><div class="eyebrow">SUA CONTA</div><h1>Perfil do personal</h1><p>Configure sua modalidade de atendimento e os dados usados nos lembretes de pagamento.</p></div></div><form class="panel coach-profile-form" id="coach-profile-form"><div class="field"><label for="coach-profile-name">Nome do personal</label><input id="coach-profile-name" name="coach" value="${esc(data.brand.coach||'')}" required /></div><div class="field"><label for="coach-attendance-mode">Modalidade de atendimento</label><select id="coach-attendance-mode" name="attendanceMode" required><option value="" ${!data.brand.attendanceMode?'selected':''} disabled>Selecione uma opção</option><option value="Online" ${data.brand.attendanceMode==='Online'?'selected':''}>Somente online</option><option value="Presencial" ${data.brand.attendanceMode==='Presencial'?'selected':''}>Somente presencial</option><option value="Ambos" ${data.brand.attendanceMode==='Ambos'?'selected':''}>Online e presencial</option></select><small>Indique como você atende seus alunos.</small></div><div class="field"><label for="coach-pix-key">Chave Pix</label><input id="coach-pix-key" name="pixKey" value="${esc(data.brand.pixKey||'')}" placeholder="CPF, e-mail, telefone ou chave aleatória" /></div><div class="field-row"><div class="field"><label for="coach-pix-bank">Banco</label><input id="coach-pix-bank" name="pixBank" value="${esc(data.brand.pixBank||'')}" placeholder="Ex.: Nubank, Itaú, Banco do Brasil" /></div><div class="field"><label for="coach-pix-holder">Nome completo do titular</label><input id="coach-pix-holder" name="pixHolder" value="${esc(data.brand.pixHolder||'')}" placeholder="Nome como aparece na conta" /></div></div><small>Chave, banco e titular serão incluídos nos lembretes preparados para o WhatsApp.</small><div class="form-actions"><button type="button" class="outline-btn" data-action="sign-out">Sair da conta</button><button class="primary-btn">Salvar perfil</button></div></form><section class="panel care-card"><h2>Anamnese dos alunos</h2><button class="outline-btn" data-edit-intake-template>Modelos de anamnese</button></section>`}
function financePaymentModal(studentId){
 const month=data.financeMonth||localDateKey().slice(0,7),entry=financeEntries(month).find(item=>item.student.id===studentId);
 if(!entry){toast('Não encontrei uma cobrança configurada para este aluno.');return}
 const stateLabel={paid:'Recebido',overdue:'Atrasado',today:'Vence hoje',upcoming:'A vencer'}[entry.status],whatsapp=whatsappReminderLink(entry);
 const paymentDestination=[data.brand.pixKey&&['Chave Pix',data.brand.pixKey],data.brand.pixBank&&['Banco',data.brand.pixBank],data.brand.pixHolder&&['Titular',data.brand.pixHolder]].filter(Boolean);
 showModal(`<div class="modal-head"><div><div class="eyebrow">PAGAMENTO PREVISTO</div><h2>${esc(entry.student.name)}</h2></div><button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div><div class="finance-payment-detail"><div><span>Valor</span><strong>${money(entry.amount)}</strong></div><div><span>Vencimento</span><strong>${formatFinanceDate(entry.dueDate)}</strong></div><div><span>Situação</span><strong class="finance-status ${entry.status}">${stateLabel}</strong></div><div><span>Modalidade</span><strong>${esc(entry.student.modality||'Presencial')}</strong></div></div>${entry.status==='paid'?`<p class="finance-modal-note">Recebimento registrado${data.financePayments[entry.key]?.paidAt?` em ${formatFinanceDate(data.financePayments[entry.key].paidAt)}`:''}.</p>`:entry.status==='overdue'?'<p class="finance-modal-note overdue">Este pagamento passou do vencimento. Você pode registrar o recebimento ou preparar uma mensagem de cobrança.</p>':'<p class="finance-modal-note">Este é o valor previsto para o aluno neste mês.</p>'}${paymentDestination.length?`<div class="finance-pix-details"><strong>Dados para pagamento via Pix</strong>${paymentDestination.map(([label,value])=>`<div><span>${label}</span><b>${esc(value)}</b></div>`).join('')}</div>`:'<p class="finance-modal-note">Configure a chave Pix, o banco e o titular no Perfil do personal.</p>'}<div class="field finance-receipt"><label for="pix-proof">Comprovante Pix (opcional)</label><input id="pix-proof" type="file" accept="application/pdf,image/jpeg,image/png,image/webp,.heic,.heif"><button type="button" class="text-link" data-download-receipt hidden></button>${entry.status==='paid'?'<button type="button" class="outline-btn" data-save-receipt disabled>Salvar comprovante</button>':''}</div><div class="modal-foot finance-modal-actions"><button type="button" class="outline-btn" data-close>Fechar</button>${entry.status==='paid'?`<button type="button" class="outline-btn" data-finance-receive="${esc(studentId)}">Reabrir cobrança</button>`:`<button type="button" class="primary-btn" data-finance-receive="${esc(studentId)}">Marcar como recebido</button>`}${entry.status==='overdue'?(whatsapp?`<a class="outline-btn finance-whatsapp" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Enviar mensagem de cobrança</a>`:'<button type="button" class="outline-btn" disabled title="Cadastre o telefone/WhatsApp do aluno">Telefone não cadastrado</button>'):''}</div>`);
 wireReceipt(entry);
}
function toggleFinancePayment(studentId,month=data.financeMonth||localDateKey().slice(0,7)){
 const student=studentBy(studentId);
 if(!student)return;
 const key=`${studentId}|${month}`,existing=data.financePayments[key]||{},wasPaid=existing.status==='paid';
 data.financePayments[key]={...existing,studentId,month,amount:Number.isFinite(Number(existing.amount))&&existing.amount!==undefined?Number(existing.amount):studentMonthlyFee(student),dueDate:existing.dueDate||financeDueDate(student,month),status:wasPaid?'pending':'paid',paidAt:wasPaid?'':localDateKey()};
 save();render();toast(wasPaid?'Pagamento voltou para em aberto':'Pagamento marcado como recebido');
}
function changeFinanceMonth(offset){
 selectedFinanceDate='';
 const current=data.financeMonth||localDateKey().slice(0,7),date=new Date(`${current}-01T12:00:00`);
 date.setMonth(date.getMonth()+offset);data.financeMonth=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;save();render();
}
function activeCount(){return data.students.filter(s=>s.status==='Ativo').length}
function studentsPage(){return `<div class="page-heading"><div><div class="eyebrow">SUA COMUNIDADE</div><h1>Alunos</h1><p>Gerencie seus alunos e acompanhe os treinos atribuídos.</p></div><div class="heading-actions"><button class="outline-btn" data-edit-intake-template>Modelos de anamnese</button><button class="outline-btn" data-action="import-students-csv">Importar CSV</button><button class="primary-btn" data-action="new-student">${icon('plus','button-icon')} Adicionar aluno</button></div></div><div class="panel" style="padding:13px 15px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:12px"><div class="section-tools"><div class="search-wrap">${icon('search','search-icon')}<input id="student-search" placeholder="Buscar aluno..." /></div><select class="filter-select" id="student-filter"><option value="Todos">Todos os alunos</option><option>Ativo</option><option>Inativo</option></select></div><span style="font-size:0.75rem;color:var(--muted)">${data.students.length} alunos</span></div><div class="cards-grid" id="student-cards">${data.students.map(studentCard).join('')}</div>`}
function studentCard(s){return `<article class="student-card" data-card-student="${s.id}"><div class="student-card-head"><div class="avatar ${s.color}">${esc(s.initials||initials(s.name))}</div><div class="student-details"><strong>${esc(s.name)}</strong><span>${esc(s.email)}</span></div><button class="small-action edit-icon-btn" data-edit-student="${s.id}" aria-label="Editar ${esc(s.name)}" title="Editar aluno"><i data-lucide="pencil" class="ui-icon" aria-hidden="true"></i></button></div><div class="student-meta"><div><div class="meta-label">OBJETIVO</div><div class="meta-value">${esc(s.goal||'Não definido')}</div></div><div><div class="meta-label">STATUS</div><div class="meta-value"><span class="tag ${s.status==='Inativo'?'status-inactive':'status-active'}">${s.status}</span></div></div></div><div class="student-details"><span>Treino atual</span><strong style="margin-top:5px">${esc(s.workout||'Nenhum treino atribuído')}</strong><small>${esc(s.modality||'Presencial')} · até ${s.weeklyAbsenceLimit||1} falta(s)/semana${studentMonthlyFee(s)>0?` · ${money(studentMonthlyFee(s))}/mês`:''}</small></div><div class="card-actions" style="margin-top:15px"><button class="text-link" data-student-plans="${s.id}">Gerenciar treinos</button><button class="text-link" data-action="student-mode" data-student="${s.id}">Visualizar app</button><button class="text-link" data-open-student-history="${s.id}">Histórico completo</button></div></article>`}
let libraryOpen=false;
function workoutsPage(){const plans=data.workouts.filter(w=>libraryOpen || w.students.length);return `<div class="page-heading"><div><div class="eyebrow">PLANEJAMENTO</div><h1>Treinos</h1><p>Monte rotinas, adicione vídeos e atribua para um ou mais alunos.</p></div><div class="heading-actions"><button class="primary-btn" data-action="new-workout">${icon('plus','button-icon')} Criar treino</button></div></div><div class="library-tabs" role="group" aria-label="Treinos"><button class="outline-btn" data-library-tab="assigned" aria-pressed="${!libraryOpen}">Fichas atribuídas</button><button class="outline-btn" data-library-tab="library" aria-pressed="${libraryOpen}">Biblioteca</button></div><div class="panel workout-library-tools" style="padding:13px 15px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between"><div class="section-tools"><div class="search-wrap">${icon('search','search-icon')}<input id="workout-search" placeholder="Buscar treino..." /></div><select class="filter-select" id="level-filter" aria-label="Classificação"><option value="">Todas as classificações</option>${[...new Set(data.workouts.map(w=>w.level).filter(Boolean))].map(level=>`<option>${esc(level)}</option>`).join('')}</select><select class="filter-select" id="workout-filter"><option value="Todos">Todos os treinos</option><option value="Grupo">Treinos em grupo</option><option value="Individual">Personalizados</option></select></div><span style="font-size:0.75rem;color:var(--muted)">${plans.length} treinos</span></div><div class="cards-grid" id="workout-cards">${plans.map(workoutCard).join('')}</div>`}
function workoutCard(workout){
 const assigned=workout.students.map(studentBy).filter(Boolean),muscles=workoutMuscleGroups(workout),expiry=workout.expiryMode==='date'&&workout.expiryDate?`Até ${formatDate(workout.expiryDate)}`:workout.expiryMode==='sessions'?`Até ${Number(workout.maxSessions)||0} sessões`:'Sem prazo';
 return `<article class="workout-card workout-card-compact" data-card-workout="${esc(workout.id)}" data-type="${assigned.length>1?'Grupo':'Individual'}"><div class="workout-body"><div class="workout-card-top"><span class="tag gray">${esc(workout.level||'Nível não definido')}</span><details class="workout-actions-menu"><summary aria-label="Mais opções para ${esc(workout.name)}" title="Mais opções">${appIcon('more')}</summary><div class="workout-actions-popover">${shareWorkout(workout)}<button type="button" data-view-workout-students="${esc(workout.id)}">Ver lista de alunos (${assigned.length})</button><button type="button" data-manage-workout-students="${esc(workout.id)}">Designar alunos</button></div></details></div><h3>${esc(workout.name)}</h3><p>${esc(workout.focus)}</p>${muscles.length?`<div class="workout-muscle-groups"><span>Grupos musculares</span><strong>${muscles.map(esc).join(' · ')}</strong></div>`:''}<div class="workout-facts"><span>${appIcon('clock')} Previsão do personal · ${workout.duration} min</span><span>${appIcon('list')} ${workout.exercises.length} exercícios</span><span>${appIcon('hourglass')} ${esc(expiry)}</span></div><div class="workout-assignees"><strong>Alunos designados</strong>${assigned.length?assigned.map(student=>`<button type="button" class="assigned-student-chip" data-open-student-history="${esc(student.id)}">${esc(student.name)}</button>`).join(''):'<span class="form-hint">Nenhum aluno designado</span>'}</div><div class="workout-footer"><button class="text-link" data-edit-workout="${esc(workout.id)}">Editar treino</button><button class="small-action" data-delete-workout="${esc(workout.id)}" aria-label="Remover treino" title="Remover treino"><i data-lucide="trash-2" class="ui-icon" aria-hidden="true"></i></button></div></div></article>`;
}
function trackingPage(){const s=data.trackingStudentConfirmed?studentBy(data.selectedTrackingStudent):null,records=s?[...(data.tracking[s.id]||[])].sort((a,b)=>a.date.localeCompare(b.date)):[],latest=records.at(-1),metrics=[['weight','Peso','kg'],['leanMass','Massa magra','kg'],['fatPct','Gordura corporal','%']],extraMetrics=latest?[['Classificação IMC',latest.bmiClassification],['Idade',latest.age?`${latest.age} anos`:'' ],['Sexo',latest.sex],['IMC informado no relatório',latest.reportedBmi],['Água corporal total',latest.bodyWater?`${latest.bodyWater} L`:'' ],['Proteína',latest.protein?`${latest.protein} kg`:'' ],['Minerais',latest.minerals?`${latest.minerals} kg`:'' ],['Massa muscular esquelética',latest.skeletalMuscleMass?`${latest.skeletalMuscleMass} kg`:'' ],['Pontuação InBody',latest.inbodyScore?`${latest.inbodyScore}/100`:'' ],['Peso ideal',latest.idealWeight?`${latest.idealWeight} kg`:'' ],['Controle de peso',latest.weightControl!==undefined?`${latest.weightControl} kg`:'' ],['Controle de gordura',latest.fatControl!==undefined?`${latest.fatControl} kg`:'' ],['Controle muscular',latest.muscleControl!==undefined?`${latest.muscleControl} kg`:'' ],['Taxa metabólica basal',latest.bmr?`${latest.bmr} kcal`:'' ],['Gordura visceral',latest.visceralFatLevel],['Grau de obesidade',latest.obesityDegree?`${latest.obesityDegree}%`:'' ],['Relação cintura/quadril',latest.waistHipRatio],['Risco por RCQ',latest.waistHipRisk],['CMB',latest.armMuscleCircumference?`${latest.armMuscleCircumference} cm`:'' ],['Classificação CMB',latest.armMuscleClassification],['Massa de gordura',latest.fatMass?`${latest.fatMass} kg`:'' ],['Classificação de gordura',latest.fatClassification],['Massa residual',latest.residualMass?`${latest.residualMass} kg`:'' ],['Massa livre de gordura',latest.leanMass?`${latest.leanMass} kg`:'' ],['Densidade corporal',latest.bodyDensity?`${latest.bodyDensity} g/mL`:'' ],['Soma de dobras',latest.skinfoldSum?`${latest.skinfoldSum} mm`:'' ],['Ombro',latest.shoulder?`${latest.shoulder} cm`:'' ],['Abdômen',latest.abdomen?`${latest.abdomen} cm`:'' ],['Braço contraído',latest.armContracted?`${latest.armContracted} cm`:'' ],['Dobra tricipital',latest.tricepsFold?`${latest.tricepsFold} mm`:'' ],['Dobra bicipital',latest.bicepsFold?`${latest.bicepsFold} mm`:'' ],['Dobra abdominal',latest.abdominalFold?`${latest.abdominalFold} mm`:'' ],['Dobra subescapular',latest.subscapularFold?`${latest.subscapularFold} mm`:'' ],['Dobra axilar média',latest.midaxillaryFold?`${latest.midaxillaryFold} mm`:'' ],['Dobra da coxa',latest.thighFold?`${latest.thighFold} mm`:'' ],['Dobra torácica',latest.chestFold?`${latest.chestFold} mm`:'' ],['Dobra suprailíaca',latest.suprailiacFold?`${latest.suprailiacFold} mm`:'' ],['Massa magra · braço direito',latest.segmentLeanRightArm?`${latest.segmentLeanRightArm} kg`:'' ],['Massa magra · braço esquerdo',latest.segmentLeanLeftArm?`${latest.segmentLeanLeftArm} kg`:'' ],['Massa magra · tronco',latest.segmentLeanTrunk?`${latest.segmentLeanTrunk} kg`:'' ],['Massa magra · perna direita',latest.segmentLeanRightLeg?`${latest.segmentLeanRightLeg} kg`:'' ],['Massa magra · perna esquerda',latest.segmentLeanLeftLeg?`${latest.segmentLeanLeftLeg} kg`:'' ],['Gordura · braço direito',latest.segmentFatRightArm?`${latest.segmentFatRightArm} kg`:'' ],['Gordura · braço esquerdo',latest.segmentFatLeftArm?`${latest.segmentFatLeftArm} kg`:'' ],['Gordura · tronco',latest.segmentFatTrunk?`${latest.segmentFatTrunk} kg`:'' ],['Gordura · perna direita',latest.segmentFatRightLeg?`${latest.segmentFatRightLeg} kg`:'' ],['Gordura · perna esquerda',latest.segmentFatLeftLeg?`${latest.segmentFatLeftLeg} kg`:'' ],['Impedância 20 kHz · braço dir.',latest.impedance20RightArm],['Impedância 20 kHz · braço esq.',latest.impedance20LeftArm],['Impedância 20 kHz · tronco',latest.impedance20Trunk],['Impedância 20 kHz · perna dir.',latest.impedance20RightLeg],['Impedância 20 kHz · perna esq.',latest.impedance20LeftLeg],['Impedância 100 kHz · braço dir.',latest.impedance100RightArm],['Impedância 100 kHz · braço esq.',latest.impedance100LeftArm],['Impedância 100 kHz · tronco',latest.impedance100Trunk],['Impedância 100 kHz · perna dir.',latest.impedance100RightLeg],['Impedância 100 kHz · perna esq.',latest.impedance100LeftLeg]]:[];return `<div class="page-heading"><div><div class="eyebrow">EVOLUÇÃO E BEM-ESTAR</div><h1>Acompanhamento</h1><p>Selecione um aluno para consultar ou registrar sua evolução.</p></div></div><div class="track-toolbar tracking-select-row"><label for="tracking-student">Aluno</label><select class="filter-select" id="tracking-student"><option value="">Selecione um aluno</option>${data.students.map(x=>`<option value="${x.id}" ${x.id===s?.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><span class="tag ${latest?.frequency==='Semanal'?'':'gray'}">${latest?.frequency||'Selecione um aluno'}</span><div class="tracking-actions"><button class="outline-btn" data-action="import-assessment" ${s?.id===assessmentStudentId?'':'disabled'} title="Os relatórios de exemplo estão disponíveis para Clara Duarte">Importar relatório</button><button class="primary-btn" data-action="new-measure" ${s?'':'disabled'}>${icon('plus','button-icon')} Registro manual</button></div></div>${!s?`<div class="empty-state tracking-prompt"><strong>Escolha um aluno para começar</strong>Os registros, gráficos e medidas serão exibidos após você selecionar a pessoa que deseja acompanhar.</div>`:!records.length?`<div class="empty-state"><strong>Ainda sem registros para ${esc(s.name)}</strong>Adicione o primeiro acompanhamento para começar a visualizar a evolução.</div>`:`<div class="track-summary-grid"><div class="stat-card"><div class="stat-top">Peso atual <span class="stat-icon">${appIcon('scale')}</span></div><div class="stat-value">${Number(latest.weight).toFixed(1)} <small>kg</small></div><div class="stat-note">${trackingDelta(records,'weight','kg')} desde o primeiro registro</div></div><div class="stat-card"><div class="stat-top">IMC estimado <span class="stat-icon">${appIcon('activity')}</span></div><div class="stat-value">${bmiLabel(latest)}</div><div class="stat-note">Calculado pelo peso e altura informados</div></div><div class="stat-card"><div class="stat-top">Massa magra <span class="stat-icon">${appIcon('trendingUp')}</span></div><div class="stat-value">${latest.leanMass?Number(latest.leanMass).toFixed(1)+' kg':'—'}</div><div class="stat-note">${trackingDelta(records,'leanMass','kg')} desde o primeiro registro</div></div><div class="stat-card"><div class="stat-top">Gordura corporal <span class="stat-icon">${appIcon('percent')}</span></div><div class="stat-value">${latest.fatPct?Number(latest.fatPct).toFixed(1)+'%':'—'}</div><div class="stat-note">Último registro · ${formatDate(latest.date)}</div></div></div><div class="track-detail-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Evolução de ${esc(s.name)}</div><div class="stat-note" style="margin-top:4px">${records.length} registros · acompanhamento ${esc(latest.frequency.toLowerCase())}</div></div></div><div class="metric-switcher">${metrics.map(([key,label])=>`<button class="${data.trackingMetric===key?'selected':''}" data-metric="${key}">${label}</button>`).join('')}</div>${chartSvg(records,data.trackingMetric)}</article><article class="panel"><div class="panel-header"><div class="panel-title">Medidas mais recentes</div><span style="font-size:0.6875rem;color:var(--muted)">${formatDate(latest.date)}</span></div><div class="measure-list">${[['Cintura',latest.waist],['Quadril',latest.hip],['Peito',latest.chest],['Braço',latest.arm],['Coxa',latest.thigh]].map(([label,value])=>`<div class="measure-line"><span>${label}</span><strong>${value?Number(value).toFixed(1)+' cm':'—'}</strong></div>`).join('')}</div><div class="measure-note">Registro ${esc(latest.frequency.toLowerCase())} · atualizado em ${formatDate(latest.date)}</div></article></div>${extraMetrics.some(([,value])=>value!==undefined&&value!=='')?`<details class="panel assessment-details" ${latest.source?'open':''}><summary><span><strong>Avaliação antropométrica completa</strong><small>${latest.source?`Dados importados de ${esc(latest.source)}`:'Composição corporal e medidas adicionais'}</small></span><time>${formatDate(latest.date)}</time>${icon('chevron-down','summary-chevron')}</summary><div class="assessment-detail-grid">${extraMetrics.filter(([,value])=>value!==undefined&&value!=='').map(([label,value])=>`<div><span>${label}</span><strong>${esc(value)}</strong></div>`).join('')}</div></details>`:''}<article class="panel track-history"><div class="panel-header"><div class="panel-title">Histórico de registros</div><span style="font-size:0.6875rem;color:var(--muted)">${records.length} registros</span></div><div class="table-scroll"><table class="track-table"><thead><tr><th>Data</th><th>Frequência</th><th>Peso</th><th>IMC</th><th>Massa magra</th><th>Gordura</th><th>Medidas</th><th></th></tr></thead><tbody>${[...records].reverse().map(r=>`<tr><td>${formatDate(r.date)}</td><td><span class="tag ${r.frequency==='Semanal'?'':'gray'}">${esc(r.frequency)}</span></td><td>${Number(r.weight).toFixed(1)} kg</td><td>${bmiLabel(r)}</td><td>${r.leanMass?Number(r.leanMass).toFixed(1)+' kg':'—'}</td><td>${r.fatPct?Number(r.fatPct).toFixed(1)+'%':'—'}</td><td>${[r.waist&&`Cint. ${r.waist}`,r.hip&&`Quad. ${r.hip}`].filter(Boolean).join(' · ')||'—'}</td><td><button class="small-action" data-edit-measure="${r.id}" aria-label="Editar registro">${appIcon('edit')}</button></td></tr>`).join('')}</tbody></table></div></article>`}`}

function feedbackPage(){const selected=data.feedbackStudentFilter||'Todos',matches=f=>selected==='Todos'||f.studentId===selected,feedback=[...data.feedback].filter(matches).sort((a,b)=>b.date.localeCompare(a.date)),logs=Object.entries(data.exerciseLogs).map(([key,value])=>{const [studentId,workoutId,index]=key.split('|');return{...value,student:studentBy(studentId),workout:workoutBy(workoutId),index}}).filter(x=>x.student&&x.workout&&(selected==='Todos'||x.studentId===selected)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));return `<div class="page-heading"><div><div class="eyebrow">RETORNO DOS ALUNOS</div><h1>Feedbacks e execução</h1><p>Filtre por aluno, consulte o histórico e transforme relatos em ajustes no treino.</p></div><span class="tag ${feedback.some(f=>!f.reviewed)?'orange':'gray'}">${feedback.filter(f=>!f.reviewed).length} relatos pendentes</span></div><div class="panel feedback-filter-bar"><label for="feedback-student-filter">Ver histórico de</label><select class="filter-select" id="feedback-student-filter"><option value="Todos" ${selected==='Todos'?'selected':''}>Todos os alunos</option>${data.students.map(s=>`<option value="${s.id}" ${selected===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>${selected!=='Todos'?`<button class="outline-btn" data-open-student-history="${selected}">${icon('arrow-up-right','button-icon')} Abrir página do aluno</button>`:''}</div><article class="panel track-history"><div class="panel-header"><div><div class="panel-title">Séries realizadas</div><div class="stat-note" style="margin-top:4px">Cargas e repetições registradas pelos alunos</div></div></div>${logs.length?`<div class="feedback-list">${logs.map(log=>`<div class="feedback-card"><div class="feedback-head"><div><button class="feedback-student-link" data-open-student-history="${log.student.id}">${esc(log.student.name)}</button><span>${esc(log.workout.name)} · ${esc(log.exercise||log.workout.exercises[Number(log.index)]?.name||'Exercício')}</span></div><span class="tag gray">${formatDate(log.date)}</span></div><div class="logged-sets">${(log.sets||[]).map((set,i)=>`<span class="logged-set ${set.done?'complete':''}"><b>${i+1}</b> ${esc(set.reps||'—')} reps · ${esc(set.weight||'—')} kg</span>`).join('')}</div></div>`).join('')}</div>`:`<div class="chart-empty">${selected==='Todos'?'Os registros de séries enviados pelos alunos aparecerão aqui.':'Este aluno ainda não registrou séries.'}</div>`}</article><article class="panel track-history"><div class="panel-header"><div><div class="panel-title">Relatos dos alunos</div><div class="stat-note" style="margin-top:4px">Cada relato oferece ações para ajustar o plano e acompanhar a resposta do aluno.</div></div></div>${feedback.length?`<div class="feedback-list">${feedback.map(f=>{const s=studentBy(f.studentId),w=workoutBy(f.workoutId);return `<div class="feedback-card ${f.pain?'feedback-alert':''}"><div class="feedback-head"><div><button class="feedback-student-link" data-open-student-history="${f.studentId}">${esc(s?.name||'Aluno removido')}</button><span>${esc(w?.name||'Treino')} · ${esc(f.exercise||'Exercício')}</span></div><span class="tag ${f.reviewed?'gray':f.pain?'orange':''}">${f.reviewed?'Ação registrada':f.pain?'Relato de dor':'Novo relato'}</span></div><div class="feedback-tags"><span class="tag ${f.effort==='pesado'?'orange':f.effort==='leve'?'gray':''}">Esforço: ${f.effort==='pesado'?'Muito pesado':f.effort==='leve'?'Muito leve':'Adequado'}</span>${f.pain?'<span class="tag orange">Relatou dor</span>':''}${f.unable?'<span class="tag gray">Não conseguiu concluir</span>':''}</div>${f.note?`<p class="feedback-note">“${esc(f.note)}”</p>`:''}${f.action?`<p class="feedback-action-note"><strong>Ação:</strong> ${esc(f.action)}</p>`:''}<div class="feedback-footer"><span>${formatDate(f.date)}</span><button class="primary-btn" data-feedback-action="${f.id}">${f.action?'Revisar plano':'Definir próximo passo'}</button></div></div>`}).join('')}</div>`:`<div class="chart-empty">Ainda não há relatos para ${selected==='Todos'?'mostrar':esc(studentBy(selected)?.name||'este aluno')}.</div>`}</article>`}
function studentHistoryPage(){const s=studentBy(data.profileStudentId);if(!s)return '<div class="empty-state">Aluno não encontrado.</div>';const workouts=data.workouts.filter(w=>w.students.includes(s.id)),feedback=data.feedback.filter(f=>f.studentId===s.id).sort((a,b)=>b.date.localeCompare(a.date)),records=[...(data.tracking[s.id]||[])].sort((a,b)=>a.date.localeCompare(b.date)),logs=studentExerciseLogs(s).map(log=>({...log,workout:workoutBy(log.workoutId)})),latest=records.at(-1);return `<div class="page-heading"><div><div class="eyebrow">PERFIL DO ALUNO</div><h1>${esc(s.name)}</h1><p>${esc(s.email)} · ${esc(s.goal||'Objetivo não definido')} · ${esc(s.status)} · ${esc(s.modality||'Presencial')} · até ${s.weeklyAbsenceLimit||1} falta(s)/semana</p></div><div class="heading-actions"><button class="outline-btn" data-page="${esc(data.studentProfileOrigin||'Alunos')}">${icon('chevron-left','button-icon')} Voltar para ${esc(data.studentProfileOrigin||'Alunos')}</button><button class="outline-btn" data-student-report="${esc(s.id)}">${icon('file-text','button-icon')} Exportar ficha completa</button><button class="primary-btn" data-edit-student="${s.id}">Editar aluno</button></div></div><div class="stats-grid"><div class="stat-card"><div class="stat-top">Treinos atribuídos</div><div class="stat-value">${workouts.length}</div><div class="stat-note">${workouts.map(w=>esc(w.name)).join(' · ')||'Nenhum plano ativo'}</div></div><div class="stat-card"><div class="stat-top">Relatos</div><div class="stat-value">${feedback.length}</div><div class="stat-note">${feedback.filter(f=>f.pain).length} com dor ou desconforto</div></div><div class="stat-card"><div class="stat-top">Registros de séries</div><div class="stat-value">${logs.length}</div><div class="stat-note">Execução registrada pelo aluno</div></div><div class="stat-card"><div class="stat-top">Último acompanhamento</div><div class="stat-value">${latest?Number(latest.weight).toFixed(1)+' kg':'—'}</div><div class="stat-note">${latest?formatDate(latest.date):'Sem medidas registradas'}</div></div></div><section class="panel care-card"><h2>Treinos do aluno</h2><button class="outline-btn" data-student-plans="${esc(s.id)}">Atribuir ou editar treinos</button></section>${intakeCard(s)}${studentScheduleEditor(s)}${coachAttendanceSummary(s)}<div class="student-history-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Evolução corporal</div><div class="stat-note">Peso · massa magra · gordura</div></div><button class="outline-btn" data-action="profile-track" data-student="${s.id}">${icon('plus','button-icon')} Registrar medidas</button></div>${records.length?`<div class="metric-switcher">${[['weight','Peso'],['leanMass','Massa magra'],['fatPct','Gordura']].map(([key,label])=>`<button class="${data.trackingMetric===key?'selected':''}" data-metric="${key}">${label}</button>`).join('')}</div>${chartSvg(records,data.trackingMetric)}`:'<div class="chart-empty">Adicione medições para acompanhar a evolução.</div>'}</article><article class="panel"><div class="panel-header"><div class="panel-title">Treinos atuais</div><button class="outline-btn" data-action="new-workout">${icon('plus','button-icon')} Criar treino</button></div>${workouts.map(w=>`<div class="history-workout"><strong>${esc(w.name)}</strong><span>${assignedPlan(w,s.id).exercises.length} exercícios · ${assignedPlan(w,s.id).exercises.map(x=>esc(studentExercise(s.id,w.id,x).name)).join(', ')}</span>${shareWorkout(w,s)}<button class="text-link" data-edit-workout="${w.id}">Editar treino</button></div>`).join('')||'<div class="chart-empty">Nenhum treino atribuído ainda.</div>'}</article><article class="panel history-wide"><div class="panel-header"><div class="panel-title">Feedbacks e próximos passos</div><span class="tag">${feedback.length} relatos</span></div>${feedback.map(f=>`<div class="history-feedback ${f.pain?'feedback-alert':''}"><div class="feedback-head"><strong>${esc(f.exercise)}</strong><span class="tag ${f.reviewed?'gray':'orange'}">${f.reviewed?'Ação registrada':'Pendente'}</span></div><p>${esc(f.note||'Sem observação escrita')} · ${formatDate(f.date)}</p><div class="feedback-tags"><span class="tag">${f.effort==='pesado'?'Peso pesado':f.effort==='leve'?'Peso leve':'Peso adequado'}</span>${f.pain?'<span class="tag orange">Dor</span>':''}${f.unable?'<span class="tag gray">Não conseguiu concluir</span>':''}</div>${f.action?`<small class="feedback-action-note">Ação: ${esc(f.action)}</small>`:`<button class="primary-btn" data-feedback-action="${f.id}">Definir próximo passo</button>`}</div>`).join('')||'<div class="chart-empty">Este aluno ainda não enviou feedbacks.</div>'}</article><article class="panel history-wide"><div class="panel-header"><div class="panel-title">Histórico de treinos realizados</div></div>${logs.map(log=>`<div class="history-workout"><strong>${esc(log.workout?.name||'Treino')} · ${formatDate(log.date)}</strong><div class="logged-sets">${(log.sets||[]).map((set,i)=>`<span class="logged-set ${set.done?'complete':''}"><b>${i+1}</b> ${esc(set.reps||'—')} reps · ${esc(set.weight||'—')} kg</span>`).join('')}</div></div>`).join('')||'<div class="chart-empty">Os registros individuais de séries aparecerão aqui.</div>'}</article></div>`}
function studentScheduleEditor(student){const schedule=getStudentSchedule(student.id),limit=Number(student.weeklyAbsenceLimit)||1;return `<section class="panel student-schedule-editor"><div class="panel-header"><div><div class="panel-title">Agenda semanal</div><div class="stat-note">Escolha um treino por dia e reserve ao menos um dia para descanso.</div></div><button type="button" class="primary-btn" data-save-student-schedule="${student.id}">Salvar agenda</button></div><div class="schedule-week-grid">${weekDays.map(([day,label])=>`<label class="schedule-day"><span>${label}</span><select data-week-day="${day}"><option value="rest" ${schedule[day]==='rest'?'selected':''}>Descanso</option>${data.workouts.map(w=>`<option value="${w.id}" ${schedule[day]===w.id?'selected':''}>${esc(w.name)}</option>`).join('')}</select></label>`).join('')}</div><div class="schedule-policy-fields"><div><strong>Faltas permitidas por semana</strong><span>Personalize conforme o combinado com o aluno.</span></div><select data-absence-limit="${student.id}" aria-label="Faltas permitidas por semana">${[1,2,3].map(n=>`<option value="${n}" ${n===limit?'selected':''}>${n} ${n===1?'falta':'faltas'} por semana</option>`).join('')}</select><button type="button" class="outline-btn" data-save-absence-limit="${student.id}">Salvar limite</button></div><p class="form-hint">Até seis treinos por semana. A agenda é compartilhada com o aluno e atualiza a lista de treinos atribuídos.</p></section>`}
function studentScheduleSummary(student){
 const schedule=getStudentSchedule(student.id);
 return `<section class="student-section student-week-plan"><div class="student-section-head"><h3>Agenda da semana</h3><span>até 6 treinos</span></div><div class="student-week-schedule">${weekDays.map(([day,label])=>{const workout=workoutBy(schedule[day]);return `<div class="student-week-day"><span>${label.slice(0,3)}</span>${workout?`<button data-scheduled-workout="${esc(workout.id)}">${esc(workout.name)}</button>`:'<small>Descanso</small>'}</div>`}).join('')}</div></section>`;
}
function saveStudentSchedule(studentId){const student=studentBy(studentId);if(!student)return;const next=Object.fromEntries(weekDays.map(([day])=>[day,root.querySelector(`[data-week-day="${day}"]`)?.value||'rest'])),training=weekDays.map(([day])=>next[day]).filter(id=>id!=='rest');if(training.length>6){toast('A agenda pode ter no máximo seis treinos e precisa reservar um dia para descanso.');return}if(new Set(training).size!==training.length){toast('Escolha cada treino em apenas um dia da semana.');return}data.studentSchedule[studentId]=next;data.workouts.forEach(w=>{w.students=w.students.filter(id=>id!==studentId);if(training.includes(w.id))w.students.push(studentId)});student.workout=training.map(id=>workoutBy(id)?.name).filter(Boolean).join(' · ')||'Sem treino atribuído';save();render();toast('Agenda semanal salva')}
function viewWorkoutStudents(id){const workout=workoutBy(id);if(!workout)return;const students=workout.students.map(studentBy).filter(Boolean);showModal(`<div class="modal-head"><h2>Alunos neste treino</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div><div class="modal-sub">${esc(workout.name)} · ${students.length} aluno${students.length===1?'':'s'}</div>${students.length?`<div class="assigned-student-list">${students.map(student=>`<div class="assigned-student-row"><div class="avatar ${student.color}">${esc(student.initials||initials(student.name))}</div><div><strong>${esc(student.name)}</strong><span>${esc(student.email)}</span></div><button type="button" class="text-link" data-open-student-history="${student.id}">Ver ficha</button></div>`).join('')}</div>`:'<div class="empty-state">Nenhum aluno designado a este treino.</div>'}<div class="modal-foot"><button type="button" class="outline-btn" data-close>Fechar</button><button type="button" class="primary-btn" data-manage-from-list="${id}">Designar alunos</button></div>`);document.querySelector('[data-manage-from-list]')?.addEventListener('click',()=>workoutAssignmentModal(id));document.querySelectorAll('.assigned-student-row [data-open-student-history]').forEach(button=>button.addEventListener('click',()=>{data.studentProfileOrigin=data.page;data.profileStudentId=button.dataset.openStudentHistory;data.page='Perfil do aluno';save();closeModal();render()}))}
function workoutAssignmentModal(id){const workout=workoutBy(id);if(!workout)return;showModal(`<div class="modal-head"><h2>Designar alunos</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div><div class="modal-sub">${esc(workout.name)} · selecione cada aluno e o dia semanal deste treino.</div><div class="search-wrap assign-search">${icon('search','search-icon')}<input id="assignment-search" type="search" placeholder="Buscar aluno pelo nome..." /></div><div class="assignment-rows">${data.students.map(student=>{const schedule=getStudentSchedule(student.id),day=weekDays.find(([key])=>schedule[key]===workout.id)?.[0]||weekDays.find(([key])=>schedule[key]==='rest')?.[0]||'mon';return `<div class="assignment-row" data-assignment-row data-student-name="${esc(student.name.toLowerCase())}"><label class="check-option"><input type="checkbox" data-assignment-student="${student.id}" ${workout.students.includes(student.id)?'checked':''}><span><strong>${esc(student.name)}</strong><small>${esc(student.email)}</small></span></label><label class="assignment-day"><span>Dia do treino</span><select data-assignment-day="${student.id}" ${workout.students.includes(student.id)?'':'disabled'}>${weekDays.map(([key,label])=>`<option value="${key}" ${day===key?'selected':''}>${label}</option>`).join('')}</select></label></div>`}).join('')||'<div class="empty-state">Cadastre alunos antes de designar este treino.</div>'}</div><p class="form-hint">Cada aluno pode ter até seis dias de treino e precisa de ao menos um dia de descanso. Conflitos de agenda são protegidos.</p><div class="modal-foot"><button type="button" class="outline-btn" data-close>Cancelar</button><button type="button" class="primary-btn" data-save-workout-assignment="${id}">Salvar designações</button></div>`);document.querySelector('#assignment-search')?.addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();document.querySelectorAll('[data-assignment-row]').forEach(row=>row.classList.toggle('hidden',!row.dataset.studentName.includes(q)))});document.querySelectorAll('[data-assignment-student]').forEach(box=>box.addEventListener('change',()=>{document.querySelector(`[data-assignment-day="${box.dataset.assignmentStudent}"]`).disabled=!box.checked}));document.querySelector('[data-save-workout-assignment]')?.addEventListener('click',()=>{const checks=[...document.querySelectorAll('[data-assignment-student]')],selected=checks.filter(box=>box.checked),updates={};for(const box of selected){const studentId=box.dataset.assignmentStudent,schedule={...getStudentSchedule(studentId)},day=document.querySelector(`[data-assignment-day="${studentId}"]`).value,conflict=workoutBy(schedule[day]);if(conflict&&conflict.id!==workout.id){toast(`${weekDays.find(([key])=>key===day)?.[1]} já tem ${conflict.name}. Ajuste a agenda na ficha do aluno.`);return}for(const [key,value] of Object.entries(schedule))if(value===workout.id&&key!==day)schedule[key]='rest';if(schedule[day]==='rest'&&Object.values(schedule).filter(value=>value!=='rest').length>=6){toast(`${studentBy(studentId)?.name} já tem seis dias de treino. Mantenha um dia de descanso.`);return}schedule[day]=workout.id;updates[studentId]=schedule}for(const box of checks.filter(item=>!item.checked)){const studentId=box.dataset.assignmentStudent,schedule={...getStudentSchedule(studentId)};for(const [day,value] of Object.entries(schedule))if(value===workout.id)schedule[day]='rest';updates[studentId]=schedule}Object.assign(data.studentSchedule,updates);workout.students=selected.map(box=>box.dataset.assignmentStudent);data.students.forEach(student=>{const assigned=data.workouts.filter(w=>w.students.includes(student.id));student.workout=assigned.map(w=>w.name).join(' · ')||'Sem treino atribuído'});save();closeModal();render();toast('Alunos e dias do treino atualizados')})}
function localDateKey(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')}
function coachAttendanceSummary(student){const records=data.attendanceRecords?.[student.id]||{},week=weekDateEntries(),absences=absenceCount(student.id);return `<section class="panel coach-attendance-summary"><div class="panel-header"><div><div class="panel-title">Presença nesta semana</div><div class="stat-note">${absences} de ${student.weeklyAbsenceLimit||1} faltas permitidas</div></div></div><div class="coach-attendance-days">${week.map(({label,date,short})=>{const entry=records[date];return `<div class="coach-attendance-day ${entry?.status||''}"><span>${label.slice(0,3)} · ${short}</span><strong>${entry?.status==='attended'?'Compareceu':entry?.status==='absent'?'Faltou':'Pendente'}</strong></div>`}).join('')}</div></section>`}
function weekDateEntries(date=new Date()){const current=new Date(date.getFullYear(),date.getMonth(),date.getDate()),mondayOffset=(current.getDay()+6)%7,start=new Date(current);start.setDate(current.getDate()-mondayOffset);return weekDays.map(([day,label],index)=>{const dateObj=new Date(start);dateObj.setDate(start.getDate()+index);return{day,label,date:[dateObj.getFullYear(),String(dateObj.getMonth()+1).padStart(2,'0'),String(dateObj.getDate()).padStart(2,'0')].join('-'),short:`${dateObj.getDate()}/${dateObj.getMonth()+1}`}})}
function absenceCount(studentId,referenceDate=new Date()){const week=weekDateEntries(referenceDate).map(item=>item.date),records=data.attendanceRecords?.[studentId]||{};return week.filter(date=>records[date]?.status==='absent').length}
function markAttendance(studentId,date,workoutId,status){const student=studentBy(studentId);if(!student)return;data.attendanceRecords=data.attendanceRecords||{};data.attendanceRecords[studentId]=data.attendanceRecords[studentId]||{};if(status==='absent'&&absenceCount(studentId)>=Number(student.weeklyAbsenceLimit||1)&&data.attendanceRecords[studentId][date]?.status!=='absent'){toast(`Limite semanal atingido (${student.weeklyAbsenceLimit||1}). Fale com seu personal.`);return}data.attendanceRecords[studentId][date]={workoutId,status,updatedAt:new Date().toISOString()};save();render();toast(status==='attended'?'Presença registrada':'Falta registrada')}
function weeklyAttendanceList(student){const schedule=getStudentSchedule(student.id),records=data.attendanceRecords?.[student.id]||{},week=weekDateEntries(),today=localDateKey(),absences=absenceCount(student.id);return `<section class="student-attendance-panel"><div class="student-section-head"><div><h3>Presença desta semana</h3><span>${absences} de ${student.weeklyAbsenceLimit||1} faltas permitidas</span></div></div><div class="attendance-day-list">${week.map(({day,label,date,short})=>{const workout=workoutBy(schedule[day]),record=records[date],isFuture=date>today;return workout?`<div class="attendance-day ${record?.status||''}"><div><span>${label} · ${short}</span><strong>${esc(workout.name)}</strong></div><div class="attendance-actions"><button type="button" class="${record?.status==='attended'?'selected':''}" data-attendance="attended" data-date="${date}" data-workout="${workout.id}" ${isFuture?'disabled':''}>Fui</button><button type="button" class="${record?.status==='absent'?'selected absent':''}" data-attendance="absent" data-date="${date}" data-workout="${workout.id}" ${isFuture?'disabled':''}>Faltei</button></div></div>`:`<div class="attendance-day rest-day"><div><span>${label} · ${short}</span><strong>Descanso</strong></div></div>`}).join('')}</div></section>`}
function feedbackActionModal(id){const f=data.feedback.find(item=>item.id===id);if(!f)return;const workout=assignedPlan(workoutBy(f.workoutId),f.studentId),baseExercise=workout?.exercises.find(x=>x.name===(f.exerciseKey||f.exercise)),exercise=baseExercise?studentExercise(f.studentId,workout.id,baseExercise):null,suggested=f.pain?'pause':f.unable?'swap':f.effort==='pesado'?'reduce-load':f.effort==='leve'?'increase-load':'check-in';const options=[['pause','Pausar este exercício e combinar alternativa'],['swap','Trocar por outro exercício'],['reduce-load','Recomendar redução de carga na próxima sessão'],['reduce-volume','Reduzir uma série do plano'],['increase-load','Reavaliar aumento de carga'],['check-in','Conversar com o aluno antes de alterar']];showModal(`<div class="modal-head"><h2>Definir próximo passo</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div><div class="modal-sub">${esc(studentBy(f.studentId)?.name||'Aluno')} · ${esc(f.exercise)} · ${formatDate(f.date)}</div><div class="field"><label for="feedback-action-choice">Ação para este relato</label><select id="feedback-action-choice">${options.map(([value,label])=>`<option value="${value}" ${value===suggested?'selected':''}>${label}</option>`).join('')}</select></div><div class="field hidden" id="feedback-replacement-wrap"><label for="feedback-replacement">Novo exercício</label><input id="feedback-replacement" list="feedback-exercise-catalog" placeholder="Buscar exercício no catálogo" /><datalist id="feedback-exercise-catalog">${exerciseCatalog.map(name=>`<option value="${esc(name)}"></option>`).join('')}</datalist></div><div class="field"><label for="feedback-action-note">Orientação para o aluno</label><textarea id="feedback-action-note" placeholder="Ex.: Na próxima sessão, teste uma carga menor e me conte como se sentiu.">${esc(f.coachNote||'')}</textarea></div><div class="modal-note">${f.pain?'Como houve relato de dor, a pausa sinaliza que o exercício precisa ser revisto com o aluno antes de voltar ao plano.':''}</div><div class="modal-foot"><button type="button" class="outline-btn" data-close>Cancelar</button><button type="button" class="primary-btn" data-apply-feedback-action>Salvar ação no plano</button></div>`);const select=document.querySelector('#feedback-action-choice'),replacement=document.querySelector('#feedback-replacement-wrap');const sync=()=>replacement.classList.toggle('hidden',select.value!=='swap');select.addEventListener('change',sync);sync();document.querySelector('[data-apply-feedback-action]').addEventListener('click',()=>{const action=select.value,note=document.querySelector('#feedback-action-note').value.trim(),newName=document.querySelector('#feedback-replacement').value.trim();if(!workout||!exercise){toast('O treino relacionado a este feedback não está disponível');return}if(action==='swap'&&!newName){toast('Escolha o exercício substituto');return}let summary='';const key=studentAdjustmentKey(f.studentId,workout.id,baseExercise.name),adjustment={...(data.studentAdjustments[key]||{})};if(action==='pause'){adjustment.pausedForReview=true;summary=`${f.exercise} pausado para ${studentBy(f.studentId)?.name||'o aluno'} até revisão conjunta.`}else if(action==='swap'){adjustment.name=newName;adjustment.pausedForReview=false;adjustment.video='';adjustment.videoId='';adjustment.coachAdjustment=`Substituído por ${newName} após o feedback.`;summary=`Para ${studentBy(f.studentId)?.name||'o aluno'}: trocar ${f.exercise} por ${newName}.`}else if(action==='reduce-volume'){const match=String(exercise.sets||'').match(/^(\d+)(\s*[×x]\s*.*)$/i);if(match&&plannedSetCount(exercise)>1){adjustment.setCount=plannedSetCount(exercise)-1;adjustment.sets=`${adjustment.setCount}${match[2]}`;}adjustment.coachAdjustment='Plano ajustado com uma série a menos após feedback do aluno.';summary=`Para ${studentBy(f.studentId)?.name||'o aluno'}: reduzir ${f.exercise} para ${adjustment.sets||exercise.sets}.`}else if(action==='reduce-load'){adjustment.coachAdjustment='Na próxima sessão, testar redução de carga e confirmar com o personal como ficou a execução.';summary='Orientação individual para testar uma carga menor na próxima sessão.'}else if(action==='increase-load'){adjustment.coachAdjustment='Na próxima sessão, reavaliar com o personal se há espaço para aumentar a carga mantendo a execução.';summary='Orientação individual para reavaliar a carga na próxima sessão.'}else{adjustment.coachAdjustment='Conversa de acompanhamento combinada antes de alterar o exercício.';summary='Conversa de acompanhamento combinada antes de alterar o exercício.'}if(note)adjustment.coachAdjustment=`${adjustment.coachAdjustment||summary} ${note}`;data.studentAdjustments[key]=adjustment;f.action=summary;f.coachNote=note;f.reviewed=true;save();closeModal();render();toast('Ação registrada no treino e no histórico')})}
function bmi(r){const h=Number(r?.height);return h>0?Number(r.weight)/(h*h):0}
function bmiLabel(r){const value=Number(r?.reportedBmi)||bmi(r);return value?value.toFixed(1):'—'}
function formatDate(date){if(!date)return '—';return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T12:00:00Z`)).replace('.','')}
function trackingDelta(records,key,unit){const first=Number(records[0]?.[key]),last=Number(records.at(-1)?.[key]);if(!first||!last||records.length<2)return 'Sem comparação';const diff=last-first,signal=diff>0?'+':'';return `${signal}${diff.toFixed(1)} ${unit}`}
function chartSvg(records,key){const configs={weight:{label:'Peso corporal',unit:'kg',color:data.brand.color||'#D7FF3C'},leanMass:{label:'Massa magra',unit:'kg',color:'#222222'},fatPct:{label:'Gordura corporal',unit:'%',color:'#858585'}};const c=configs[key]||configs.weight,valid=records.filter(r=>Number(r[key]));if(!valid.length)return '<div class="chart-empty">Sem dados suficientes para este indicador.</div>';const W=560,H=190,L=30,R=30,T=18,B=10,values=valid.map(r=>Number(r[key])),min=Math.min(...values),max=Math.max(...values),pad=(max-min||Math.max(max*.04,1))*.3,lo=min-pad,hi=max+pad,pts=valid.map((r,i)=>({x:L+(valid.length===1?(W-L-R)/2:i*(W-L-R)/(valid.length-1)),y:T+(hi-Number(r[key]))/(hi-lo)*(H-T-B),v:Number(r[key]),date:r.date})),line=pts.map((p,i)=>`${i?'L':'M'} ${p.x} ${p.y}`).join(' '),area=`${line} L ${pts.at(-1).x} ${H-B} L ${pts[0].x} ${H-B} Z`;return `<div class="chart-wrap"><div class="chart-caption"><span>${c.label}</span><strong>${values.at(-1).toFixed(1)} ${c.unit}</strong></div><svg class="trend-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de ${c.label.toLowerCase()} ao longo do tempo" preserveAspectRatio="none"><line x1="${L}" y1="${T}" x2="${W-R}" y2="${T}" class="chart-gridline"/><line x1="${L}" y1="${(T+H-B)/2}" x2="${W-R}" y2="${(T+H-B)/2}" class="chart-gridline"/><line x1="${L}" y1="${H-B}" x2="${W-R}" y2="${H-B}" class="chart-gridline"/><path d="${area}" fill="${c.color}" opacity=".12"/><path d="${line}" fill="none" stroke="${c.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="${c.color}" stroke="var(--surface)" stroke-width="2"><title>${formatDate(p.date)}: ${p.v.toFixed(1)} ${c.unit}</title></circle>`).join('')}</svg><div class="chart-dates">${pts.map((point,index)=>{
 const last = pts.length - 1;
 if (![0, Math.round(last / 2), last].includes(index)) return '';
 return `<time datetime="${esc(point.date)}" style="left:${point.x / W * 100}%">${formatShortDate(point.date)}</time>`;
}).join('')}</div></div>`}
function formatShortDate(date){const d=new Date(`${date}T12:00:00Z`);return `${String(d.getUTCDate()).padStart(2,'0')}/${String(d.getUTCMonth()+1).padStart(2,'0')}`}
function importAssessmentModal(){const student=studentBy(data.selectedTrackingStudent);if(!student||student.id!==assessmentStudentId){toast('Os relatórios de exemplo estão disponíveis para Clara Duarte. Selecione essa aluna para importar.');return}showModal(`<div class="modal-head"><h2>Importar avaliação</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div><div class="modal-sub">Selecione um relatório fictício para importar. Os campos serão associados a ${esc(student.name)}.</div><form id="import-assessment-form"><div class="field"><label for="assessment-template">Relatório</label><select id="assessment-template" name="template" required><option value="">Selecione um relatório</option><option value="nutrition">Avaliação da nutricionista · ${formatDate(importedAssessments.nutrition.date)}</option><option value="bioimpedance">Bioimpedância da balança · ${formatDate(importedAssessments.bioimpedance.date)}</option></select></div><div class="import-assessment-note"><strong>Importação automática demonstrativa</strong><span>Os valores do relatório de exemplo serão adicionados ao histórico local. Para outros relatórios, use o registro manual e confira os dados antes de salvar.</span></div><div class="modal-foot"><span></span><div><button type="button" class="outline-btn" data-close>Cancelar</button><button class="primary-btn">Importar dados</button></div></div></form>`);document.querySelector('#import-assessment-form').addEventListener('submit',event=>{event.preventDefault();const type=new FormData(event.currentTarget).get('template'),template=importedAssessments[type];if(!template)return;const records=data.tracking[student.id]||[],existing=records.find(record=>record.date===template.date&&record.source===template.source);if(existing)Object.assign(existing,structuredClone(template));else records.push(structuredClone(template));data.tracking[student.id]=records.sort((a,b)=>a.date.localeCompare(b.date));save();render();toast(existing?'Avaliação atualizada':'Avaliação importada')})}
const detailedMetrics=[['age','Idade (anos)','number','1'],['sex','Sexo informado no relatório','text',''],['reportedBmi','IMC informado no relatório','number','0.1'],['bodyWater','Água corporal total (L)','number','0.1'],['protein','Proteína (kg)','number','0.1'],['minerals','Minerais (kg)','number','0.1'],['skeletalMuscleMass','Massa muscular esquelética (kg)','number','0.01'],['inbodyScore','Pontuação InBody (0 a 100)','number','1'],['idealWeight','Peso ideal indicado (kg)','number','0.1'],['weightControl','Controle de peso indicado (kg)','number','0.1'],['fatControl','Controle de gordura indicado (kg)','number','0.1'],['muscleControl','Controle muscular indicado (kg)','number','0.1'],['bmr','Taxa metabólica basal (kcal)','number','1'],['visceralFatLevel','Nível de gordura visceral','number','1'],['obesityDegree','Grau de obesidade (%)','number','0.1'],['fatMass','Massa de gordura (kg)','number','0.1'],['residualMass','Massa residual (kg)','number','0.1'],['waistHipRatio','Relação cintura/quadril','number','0.01'],['waistHipRisk','Risco metabólico por RCQ','text',''],['armMuscleCircumference','Circunferência muscular do braço (cm)','number','0.1'],['armMuscleClassification','Classificação CMB','text',''],['bmiClassification','Classificação do IMC','text',''],['fatClassification','Classificação do percentual de gordura','text',''],['bodyDensity','Densidade corporal (g/mL)','number','0.001'],['skinfoldSum','Soma das dobras (mm)','number','0.1'],['shoulder','Ombro (cm)','number','0.1'],['abdomen','Abdômen (cm)','number','0.1'],['armContracted','Braço contraído (cm)','number','0.1'],['tricepsFold','Dobra tricipital (mm)','number','0.1'],['bicepsFold','Dobra bicipital (mm)','number','0.1'],['abdominalFold','Dobra abdominal (mm)','number','0.1'],['subscapularFold','Dobra subescapular (mm)','number','0.1'],['midaxillaryFold','Dobra axilar média (mm)','number','0.1'],['thighFold','Dobra da coxa (mm)','number','0.1'],['chestFold','Dobra torácica (mm)','number','0.1'],['suprailiacFold','Dobra suprailíaca (mm)','number','0.1'],['segmentLeanRightArm','Massa magra segmentar · braço direito (kg)','number','0.01'],['segmentLeanLeftArm','Massa magra segmentar · braço esquerdo (kg)','number','0.01'],['segmentLeanTrunk','Massa magra segmentar · tronco (kg)','number','0.01'],['segmentLeanRightLeg','Massa magra segmentar · perna direita (kg)','number','0.01'],['segmentLeanLeftLeg','Massa magra segmentar · perna esquerda (kg)','number','0.01'],['segmentFatRightArm','Gordura segmentar · braço direito (kg)','number','0.01'],['segmentFatLeftArm','Gordura segmentar · braço esquerdo (kg)','number','0.01'],['segmentFatTrunk','Gordura segmentar · tronco (kg)','number','0.01'],['segmentFatRightLeg','Gordura segmentar · perna direita (kg)','number','0.01'],['segmentFatLeftLeg','Gordura segmentar · perna esquerda (kg)','number','0.01'],['impedance20RightArm','Impedância 20 kHz · braço direito','number','0.1'],['impedance20LeftArm','Impedância 20 kHz · braço esquerdo','number','0.1'],['impedance20Trunk','Impedância 20 kHz · tronco','number','0.1'],['impedance20RightLeg','Impedância 20 kHz · perna direita','number','0.1'],['impedance20LeftLeg','Impedância 20 kHz · perna esquerda','number','0.1'],['impedance100RightArm','Impedância 100 kHz · braço direito','number','0.1'],['impedance100LeftArm','Impedância 100 kHz · braço esquerdo','number','0.1'],['impedance100Trunk','Impedância 100 kHz · tronco','number','0.1'],['impedance100RightLeg','Impedância 100 kHz · perna direita','number','0.1'],['impedance100LeftLeg','Impedância 100 kHz · perna esquerda','number','0.1']];
function trackModal(id){const s=studentBy(data.selectedTrackingStudent);if(!s){toast('Selecione um aluno antes de registrar medidas');return}const old=(data.tracking[s.id]||[]).find(x=>x.id===id),r=old||{};showModal(`<div class="modal-head"><h2>${old?'Editar registro':'Novo acompanhamento'}</h2><button class="icon-btn" data-close>${icon('x','button-icon')}</button></div><div class="modal-sub">Registre peso, composição corporal e medidas de ${esc(s.name)}.</div><form id="track-form"><div class="field-row"><div class="field"><label>Data da avaliação</label><input name="date" type="date" required value="${esc(r.date||new Date().toISOString().slice(0,10))}" /></div><div class="field"><label>Frequência</label><select name="frequency"><option ${r.frequency==='Semanal'?'selected':''}>Semanal</option><option ${!r.frequency||r.frequency==='Mensal'?'selected':''}>Mensal</option><option ${r.frequency==='Importado'?'selected':''}>Importado</option></select></div></div><div class="field-row"><div class="field"><label>Peso (kg)</label><input name="weight" type="number" step="0.1" min="1" required value="${esc(r.weight??'')}" placeholder="Ex.: 68,5" /></div><div class="field"><label>Altura (m) <span class="optional">para calcular o IMC</span></label><input name="height" type="number" step="0.01" min="0.5" max="2.5" value="${esc(r.height??'')}" placeholder="Ex.: 1,65" /></div></div><div class="field-row"><div class="field"><label>Massa magra (kg) <span class="optional">opcional</span></label><input name="leanMass" type="number" step="0.1" min="0" value="${esc(r.leanMass??'')}" placeholder="Ex.: 45,2" /></div><div class="field"><label>Gordura corporal (%) <span class="optional">opcional</span></label><input name="fatPct" type="number" step="0.1" min="0" max="100" value="${esc(r.fatPct??'')}" placeholder="Ex.: 28,4" /></div></div><div class="field"><label>Medidas corporais <span class="optional">em centímetros · todas opcionais</span></label><div class="field-row measure-inputs">${[['waist','Cintura'],['hip','Quadril'],['chest','Peito'],['arm','Braço'],['thigh','Coxa']].map(([key,label])=>`<div class="field"><label>${label}</label><input name="${key}" type="number" step="0.1" min="0" value="${esc(r[key]??'')}" placeholder="cm" /></div>`).join('')}</div></div><details class="track-extra-details"><summary>Composição e medidas detalhadas <span class="optional">opcional</span>${icon('chevron-down','summary-chevron')}</summary><input type="hidden" name="source" value="${esc(r.source||'')}" /><div class="track-extra-grid">${detailedMetrics.map(([key,label,type,step])=>`<div class="field"><label>${label}</label><input name="${key}" type="${type}" ${type==='number'?`step="${step}" ${['weightControl','fatControl'].includes(key)?'':'min="0"'}`:''} value="${esc(r[key]??'')}" /></div>`).join('')}</div></details><div class="modal-foot" style="justify-content:space-between">${old?`<button type="button" class="danger-btn" data-delete-measure="${old.id}">Remover registro</button>`:'<span></span>'}<div style="display:flex;gap:8px"><button type="button" class="outline-btn" data-close>Cancelar</button><button class="primary-btn">${old?'Salvar alterações':'Salvar registro'}</button></div></div></form>`);document.querySelector('#track-form').addEventListener('submit',e=>{e.preventDefault();const raw=Object.fromEntries(new FormData(e.target));const textKeys=new Set(['date','frequency','source','waistHipRisk','armMuscleClassification','bmiClassification','fatClassification','sex']);const entry={id:old?.id||'m'+Date.now(),...Object.fromEntries(Object.entries(raw).map(([k,v])=>[k,textKeys.has(k)?v:v===''?'':Number(v)]))};if(!data.tracking[s.id])data.tracking[s.id]=[];if(old)data.tracking[s.id]=data.tracking[s.id].map(x=>x.id===old.id?entry:x);else data.tracking[s.id].push(entry);data.tracking[s.id].sort((a,b)=>a.date.localeCompare(b.date));save();render();toast(old?'Registro atualizado':'Acompanhamento registrado')});document.querySelector('[data-delete-measure]')?.addEventListener('click',()=>{data.tracking[s.id]=data.tracking[s.id].filter(x=>x.id!==old.id);save();render();toast('Registro removido')})}
function settingsPage(){
 const d=getAppearanceDraft(),changed=isAppearanceDraftChanged(),restoreEnabled=!appearanceMatches(defaultBrand,d),audit=[...(data.appearanceAudit||[])].reverse().slice(0,5),contrast=contrastPanel(d),previewWeek=weekDateEntries(),previewWeekLabel=`${previewWeek[0].short} — ${previewWeek[6].short}`;
 return `<div class="page-heading appearance-heading"><div><div class="eyebrow">PERSONALIZE SEU APP</div><h1>Identidade visual</h1><p>As alterações ficam na prévia até você salvar.</p></div><div class="heading-actions"><button class="outline-btn" data-action="restore-brand" ${restoreEnabled?'':'disabled'}>Restaurar padrão</button><button class="primary-btn" data-action="save-brand" ${changed?'':'disabled'}>Salvar alterações</button></div></div><div class="appearance-layout"><main class="panel settings-panel appearance-form"><section class="appearance-card" id="appearance-import"><div class="appearance-card-head"><div><span class="eyebrow">IMPORTAR DA MARCA</span><h2>Extrair cores de uma imagem</h2><p>Envie o logo ou uma imagem de referência; vamos sugerir uma paleta.</p></div><span class="appearance-step">01</span></div><div class="appearance-example-case"><div class="appearance-example-head"><div><strong>Exemplo de personal</strong><span>${esc(demoCoachBrand.name)}</span></div><button type="button" class="outline-btn" data-action="apply-coach-example">Aplicar exemplo</button></div><div class="appearance-example-logos"><img src="${demoCoachBrand.logo}" alt="Jeffeter Rodrigues em fundo claro"><div><img src="${demoCoachBrand.logoDark}" alt="Jeffeter Rodrigues em fundo escuro"></div></div><div class="appearance-example-palette">${[['Primária',demoCoachBrand.color],['Secundária',demoCoachBrand.secondary]].map(([label,color])=>`<span><i style="--example-color:${color}"></i><b>${label}</b><code>${color}</code></span>`).join('')}</div><small>Salve as alterações para usar esta identidade no aplicativo e nos PDFs.</small></div><label class="image-dropzone" for="appearance-image"><span class="upload-icon">${icon('cloud-upload','upload-icon-svg')}</span><strong>Enviar outra imagem</strong><span>PNG, JPG, SVG ou WEBP · até 5 MB</span><input id="appearance-image" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" /></label><div class="extracted-swatches" id="extracted-swatches">${extractedPalette.length?paletteSwatches(extractedPalette):'<span class="form-hint">As cores detectadas aparecerão aqui.</span>'}</div><button type="button" class="outline-btn" data-action="suggest-image" ${extractedPalette.length?'':'disabled'}>Aplicar sugestão</button></section><section class="appearance-card" id="appearance-logos"><div class="appearance-card-head"><div><span class="eyebrow">IDENTIDADE</span><h2>Marca e logos</h2><p>Os arquivos são usados sem recoloração.</p></div><span class="appearance-step">02</span></div><div class="field"><label for="brand-name">Nome da marca</label><input id="brand-name" value="${esc(d.name)}" placeholder="Alpe" /></div><div class="field"><label for="coach-name">Nome do personal</label><input id="coach-name" value="${esc(d.coach)}" placeholder="Ex.: Rafael Mendes" /></div>${[['logo','Logo principal','Horizontal · fundo claro'],['logoDark','Logo para fundo escuro','Horizontal · opcional'],['symbol','Símbolo','Quadrado · opcional']].map(([key,label,hint])=>`<div class="logo-upload-row"><div><strong>${label}</strong><span>${hint}</span></div><label class="file-upload-button">${d[key]?'Trocar arquivo':'Enviar arquivo'}<input type="file" data-logo-field="${key}" accept="image/svg+xml,image/png,image/webp" /></label><button type="button" class="icon-btn clear-logo" data-clear-logo="${key}" aria-label="Remover ${label}" ${d[key]?'':'disabled'}>${icon('x','button-icon')}</button></div>`).join('')}<span class="form-hint">SVG, PNG ou WEBP transparente · até 2 MB por arquivo</span></section><section class="appearance-card" id="appearance-colors"><div class="appearance-card-head"><div><span class="eyebrow">CORES DA MARCA</span><h2>Escolha sua paleta</h2><p>Defina as cores que aparecem em botões, links, gráficos e menus.</p></div><span class="appearance-step">03</span></div><div class="field-row"><div class="field"><label for="brand-color">Cor primária</label><div class="color-input-group"><input id="brand-color" type="color" value="${esc(d.color)}" /><input id="brand-color-hex" type="text" value="${esc(d.color)}" maxlength="7" aria-label="Código HEX da cor primária" /></div></div><div class="field"><label for="brand-secondary">Cor secundária</label><div class="color-input-group"><input id="brand-secondary" type="color" value="${esc(d.secondary)}" /><input id="brand-secondary-hex" type="text" value="${esc(d.secondary)}" maxlength="7" aria-label="Código HEX da cor secundária" /></div></div></div><div class="field-row"><div class="field"><label>Texto sobre a cor primária</label><select id="brand-text-mode"><option value="auto" ${d.textOnPrimary==='auto'?'selected':''}>Automático (recomendado)</option><option value="light" ${d.textOnPrimary==='light'?'selected':''}>Branco</option><option value="dark" ${d.textOnPrimary==='dark'?'selected':''}>Escuro</option></select></div><div class="field field-action"><label for="secondary-ratio">Contraste mínimo entre as cores</label><select id="secondary-ratio"><option value="4.5">4,5:1 · AA</option><option value="3">3:1 · texto grande</option><option value="7">7:1 · AAA</option></select><button type="button" class="outline-btn" data-action="generate-secondary">Gerar cor secundária</button></div></div><div id="secondary-results" aria-live="polite"></div>${contrast}</section><section class="appearance-card appearance-audit" id="appearance-history"><div class="appearance-card-head"><div><span class="eyebrow">HISTÓRICO</span><h2>Alterações recentes</h2><p>Registradas neste navegador quando a aparência é salva.</p></div><span class="appearance-step">04</span></div>${audit.length?`<div class="audit-list">${audit.map(row=>`<div class="audit-row"><span class="audit-mark">${icon('arrow-up-right','ui-icon')}</span><div><strong>${esc(row.summary)}</strong><span>${esc(row.user)} · ${formatDate(row.date)} · ${esc(row.time)}</span><small>${esc(row.source)}</small></div></div>`).join('')}</div>`:'<div class="audit-empty">Nenhuma alteração salva ainda.</div>'}</section></main><aside class="panel brand-live-preview" id="brand-live-preview"><div class="live-preview-title"><div><span class="eyebrow">PRÉ-VISUALIZAÇÃO</span><h2>Área do aluno</h2></div><span class="tag">PWA</span></div><div class="preview-theme-switch"><button type="button" data-preview-theme="light" class="${appearancePreviewTheme==='light'?'active':''}" aria-pressed="${appearancePreviewTheme==='light'}">Claro</button><button type="button" data-preview-theme="dark" class="${appearancePreviewTheme==='dark'?'active':''}" aria-pressed="${appearancePreviewTheme==='dark'}">Escuro</button></div><div class="mini-phone student-mini-preview ${appearancePreviewTheme==='dark'?'preview-dark':''}" data-live-frame style="--live-accent:${esc(d.color)};--live-secondary:${esc(d.secondary)};--live-on-accent:${primaryTextColor(d.color,d.textOnPrimary)};--live-on-secondary:${primaryTextColor(d.secondary)}"><header class="mini-student-header"><div class="mini-student-brand" data-live-brand>${appearancePreviewBrand(d,appearancePreviewTheme)}</div><div class="mini-student-actions"><span class="mini-theme-icon">${icon(appearancePreviewTheme==='dark'?'sun':'moon','preview-lucide')}</span><span class="mini-profile">AS</span></div></header><main class="mini-student-content"><section class="mini-student-greeting"><span class="mini-date">${new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'2-digit',month:'long'}).format(new Date())}</span><h3>Olá, Ana</h3></section><section class="mini-student-today"><span class="mini-today-label">SEU TREINO DE HOJE</span><h4>Treino A · Inferiores</h4><p>Força e hipertrofia</p><div class="mini-today-meta"><span>${icon('clock','preview-lucide')} 55 min</span><span>${icon('list','preview-lucide')} 4 exercícios</span></div><b>Começar treino ${icon('chevron-right','preview-lucide')}</b></section><section class="mini-student-week"><div class="mini-student-section-head"><strong>Sua semana</strong><span>${previewWeekLabel}</span></div><div class="mini-week-days">${previewWeek.map((day,index)=>`<div class="mini-week-day ${day.date===localDateKey()?'current':''} ${index<2?'done':''}"><span>${day.label.slice(0,3)}</span><b>${day.short.split('/')[0]}</b><i></i></div>`).join('')}</div></section><section class="mini-student-exercises"><div class="mini-student-section-head"><strong>Exercícios do treino de hoje</strong><span>4 movimentos</span></div><div class="mini-exercise-row"><b>01</b><span>Agachamento livre<small>4 séries × 10 repetições · 90 s</small></span>${icon('play','preview-lucide')}</div><div class="mini-exercise-row"><b>02</b><span>Leg press 45°<small>3 séries × 12 repetições · 60 s</small></span>${icon('play','preview-lucide')}</div></section></main><nav class="mini-phone-nav" aria-label="Navegação do aluno"><span class="selected">${icon('house','preview-lucide')}Início</span><span>${icon('dumbbell','preview-lucide')}Treinos</span><span>${icon('chart-no-axes-combined','preview-lucide')}Evolução</span><span>${icon('bookmark','preview-lucide')}Indicações</span><span>${icon('user-round','preview-lucide')}Perfil</span></nav></div><p class="live-preview-caption">Os dados não são aplicados até clicar em Salvar alterações.</p></aside></div>`
}
function wireAppearanceEditor(){
 const nameInput=root.querySelector('#brand-name'),coachInput=root.querySelector('#coach-name'),primary=root.querySelector('#brand-color'),secondary=root.querySelector('#brand-secondary'),primaryHex=root.querySelector('#brand-color-hex'),secondaryHex=root.querySelector('#brand-secondary-hex'),textMode=root.querySelector('#brand-text-mode');
 const validHex=value=>/^#?[0-9a-f]{6}$/i.test(String(value||'').trim());
 const normalizedHex=value=>{const clean=String(value||'').trim().replace(/^#/,'').toLowerCase();return `#${clean}`};
 const updateHex=(input,key)=>{if(!input)return;const value=input.value;if(validHex(value)){input.removeAttribute('aria-invalid');updateAppearanceDraft({[key]:normalizedHex(value)})}};
 nameInput?.addEventListener('input',()=>updateAppearanceDraft({name:nameInput.value}));
 coachInput?.addEventListener('input',()=>updateAppearanceDraft({coach:coachInput.value}));
 primary?.addEventListener('input',()=>updateAppearanceDraft({color:primary.value.toLowerCase()}));
 secondary?.addEventListener('input',()=>updateAppearanceDraft({secondary:secondary.value.toLowerCase()}));
 primaryHex?.addEventListener('input',()=>updateHex(primaryHex,'color'));
 secondaryHex?.addEventListener('input',()=>updateHex(secondaryHex,'secondary'));
 [[primaryHex,'color',primary],[secondaryHex,'secondary',secondary]].forEach(([input,key,colorInput])=>input?.addEventListener('change',()=>{if(validHex(input.value)){updateAppearanceDraft({[key]:normalizedHex(input.value)});input.removeAttribute('aria-invalid')}else{input.setAttribute('aria-invalid','true');input.value=getAppearanceDraft()[key];toast('Digite uma cor hexadecimal válida, como #23B8C2')}}));
 textMode?.addEventListener('change',()=>updateAppearanceDraft({textOnPrimary:textMode.value}));
 const ratioField = root.querySelector('#secondary-ratio');
 const results = root.querySelector('#secondary-results');
 ratioField.addEventListener('change', () => results.replaceChildren());
 root.querySelector('[data-action="generate-secondary"]').addEventListener('click', () => {
   const {color, secondary} = getAppearanceDraft();
   const target = Number(ratioField.value);
   const options = secondarySuggestions(color, secondary, target);
   if (!options.length) {
     results.textContent = 'Nenhum tom da secundária atingiu o contraste nessa direção. Escolha outra cor de partida ou diminua o contraste mínimo.';
     return;
   }
   if (contrastRatio(color, secondary) >= target) {
     results.textContent = 'A secundária atual já atinge o contraste escolhido (' + contrastRatio(color, secondary).toFixed(2).replace('.', ',') + ':1).';
     return;
   }
   const choose = hex => {
     updateAppearanceDraft({secondary:hex});
     appearanceSource = 'generated';
     results.innerHTML = '<p class="form-hint">Tons de secundária para esta primária</p><div class="extracted-swatches">' + options.map(tone =>
       `<button type="button" class="extracted-swatch" data-secondary-tone="${tone}" aria-pressed="${tone === hex}" style="--swatch:${tone}"><span></span><code>${tone}</code><small>${contrastRatio(color,tone).toFixed(2).replace('.', ',')}:1</small></button>`
     ).join('') + '</div>';
   };
   results.onclick = event => {
     const button = event.target.closest('[data-secondary-tone]');
     if (button) {
       choose(button.dataset.secondaryTone);
       results.querySelector('[aria-pressed="true"]').focus();
     }
   };
   choose(options[0]);
 });
 root.querySelectorAll('[data-preview-theme]').forEach(button=>button.addEventListener('click',()=>{appearancePreviewTheme=button.dataset.previewTheme;root.querySelectorAll('[data-preview-theme]').forEach(item=>{const active=item.dataset.previewTheme===appearancePreviewTheme;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active))});root.querySelector('.mini-phone')?.classList.toggle('preview-dark',appearancePreviewTheme==='dark');const previewBrand=root.querySelector('[data-live-brand]');if(previewBrand)previewBrand.innerHTML=appearancePreviewBrand(getAppearanceDraft(),appearancePreviewTheme);const previewThemeIcon=root.querySelector('.mini-theme-icon');if(previewThemeIcon)previewThemeIcon.innerHTML=icon(appearancePreviewTheme==='dark'?'sun':'moon','preview-lucide')}));
 root.querySelectorAll('[data-logo-field]').forEach(input=>input.addEventListener('change',()=>{const file=input.files?.[0];if(!file)return;if(file.size>2*1024*1024){toast('Cada logo pode ter até 2 MB');input.value='';return}const reader=new FileReader();reader.onload=()=>{updateAppearanceDraft({[input.dataset.logoField]:String(reader.result||'')});const label=input.closest('label');if(label)label.firstChild.textContent='Trocar arquivo';toast('Logo atualizado na prévia')};reader.readAsDataURL(file)}));
 root.querySelectorAll('[data-clear-logo]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.clearLogo;updateAppearanceDraft({[key]:''});const input=root.querySelector(`[data-logo-field="${key}"]`);if(input)input.value='';const label=input?.closest('label');if(label)label.firstChild.textContent='Enviar arquivo'}));
 const imageInput=root.querySelector('#appearance-image');imageInput?.addEventListener('change',async()=>{const file=imageInput.files?.[0];if(!file)return;try{extractedPalette=await extractPalette(file);updateAppearanceDraft({});toast('Cores extraídas para a prévia')}catch(error){toast(error.message||'Não foi possível ler a imagem')}});
 root.querySelector('[data-action="suggest-image"]')?.addEventListener('click',()=>{if(!extractedPalette.length)return;appearanceSource='image';updateAppearanceDraft({color:extractedPalette[0],secondary:extractedPalette[1]||secondaryForSingleColor(extractedPalette[0])});toast('Sugestão aplicada à prévia')});
 root.querySelector('[data-action="restore-brand"]')?.addEventListener('click',()=>{appearanceSource='manual';appearanceDraft={...defaultBrand};updateAppearanceDraft({});toast('Padrão restaurado na prévia')});
 root.querySelector('[data-action="apply-coach-example"]')?.addEventListener('click',()=>{appearanceSource='manual';updateAppearanceDraft(demoCoachBrand);toast('Identidade de demonstração aplicada à prévia')});
 root.querySelector('[data-action="save-brand"]')?.addEventListener('click',saveBrand);
}
function wireCommon(){
 wireReportExports();
 root.querySelector('[data-edit-intake-template]')?.addEventListener('click',openIntakeLibrary);
 root.querySelector('[data-open-current-finance]')?.addEventListener('click',()=>{data.financeMonth=localDateKey().slice(0,7);selectedFinanceDate='';navigateCoachPage('Financeiro');});
 root.querySelectorAll('[data-student-plans]').forEach(b=>b.onclick=()=>openStudentPlans(studentBy(b.dataset.studentPlans)));
 wireExpiryNotices();
 root.querySelectorAll('[data-renew],[data-reassign]').forEach(button=>button.onclick=()=>manageExpiry(studentBy(button.dataset.forStudent),workoutBy(button.dataset.renew||button.dataset.reassign),!!button.dataset.reassign));
 root.querySelectorAll('[data-library-tab]').forEach(button=>button.onclick=()=>{libraryOpen=button.dataset.libraryTab==='library';render();});
 root.querySelector('#level-filter')?.addEventListener('change',filterWorkouts);
 const moreDialog = root.querySelector('.more-nav-dialog');
 root.querySelector('[data-more-nav]').onclick = ()=>moreDialog.showModal();
 moreDialog.querySelector('[data-dismiss-more]').onclick = ()=>moreDialog.close();
 moreDialog.querySelectorAll('[data-more-page]').forEach(button=>button.onclick=()=>{
   moreDialog.close();
   navigateCoachPage(button.dataset.morePage);
 });
 root.querySelector('[data-action="sign-out"]')?.addEventListener('click',signOut);
 root.querySelector('[data-new-indication]')?.addEventListener('click',()=>indicationEditor());
 root.querySelectorAll('[data-edit-indication]').forEach(button=>button.addEventListener('click',()=>{
   const item = data.indications.find(entry=>entry.id===button.dataset.editIndication);
   if(item) indicationEditor(item);
 }));
 root.querySelector('[data-action="edit-overview-phrase"]')?.addEventListener('click', editOverviewPhrase);
 root.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>navigateCoachPage(el.dataset.page)));
 root.querySelectorAll('[data-action="theme"]').forEach(el=>el.addEventListener('click',()=>{data.theme=data.theme==='dark'?'light':'dark';save();render()}));
 root.querySelectorAll('[data-action="student-mode"]').forEach(el=>el.addEventListener('click',()=>navigateStudentMode(el.dataset.student)));
 root.querySelectorAll('[data-finance-open]').forEach(button=>button.addEventListener('click',()=>financePaymentModal(button.dataset.financeOpen)));
 root.querySelectorAll('[data-payment-date]').forEach(button => button.onclick = () => {
   selectedFinanceDate = button.dataset.paymentDate;
   render();
   root.querySelector(`[data-payment-date="${selectedFinanceDate}"]`).focus({preventScroll:true});
 });
 root.querySelector('[data-finance-all]')?.addEventListener('click', () => {selectedFinanceDate=''; render()});
 root.querySelector('[data-finance-today]')?.addEventListener('click', () => {
   selectedFinanceDate=localDateKey(); data.financeMonth=selectedFinanceDate.slice(0,7); save(); render();
 });
 root.querySelectorAll('[data-finance-month-step]').forEach(button=>button.addEventListener('click',()=>changeFinanceMonth(Number(button.dataset.financeMonthStep))));
 root.querySelector('#finance-month')?.addEventListener('change',event=>{if(/^\d{4}-\d{2}$/.test(event.target.value)){selectedFinanceDate='';data.financeMonth=event.target.value;save();render()}});
 root.querySelector('#coach-profile-form')?.addEventListener('submit',event=>{event.preventDefault();const values=Object.fromEntries(new FormData(event.currentTarget));data.brand.coach=values.coach.trim();data.brand.attendanceMode=values.attendanceMode;data.brand.pixKey=values.pixKey.trim();data.brand.pixBank=values.pixBank.trim();data.brand.pixHolder=values.pixHolder.trim();save();render();toast('Perfil do personal salvo')});
 root.querySelectorAll('[data-action="scroll-preview"]').forEach(el=>el.addEventListener('click',()=>document.querySelector('#brand-live-preview')?.scrollIntoView({behavior:'smooth',block:'center'})));
 root.querySelectorAll('[data-action="new-student"]').forEach(el=>el.addEventListener('click',()=>studentModal()));root.querySelectorAll('[data-action="import-students-csv"]').forEach(el=>el.addEventListener('click',openStudentCsvImport));root.querySelectorAll('[data-action="new-workout"]').forEach(el=>el.addEventListener('click',()=>openWorkoutEditor()));root.querySelectorAll('[data-action="new-measure"]').forEach(el=>el.addEventListener('click',()=>trackModal()));root.querySelectorAll('[data-action="import-assessment"]').forEach(el=>el.addEventListener('click',()=>importAssessmentModal()));root.querySelectorAll('[data-edit-measure]').forEach(el=>el.addEventListener('click',()=>trackModal(el.dataset.editMeasure)));
 root.querySelectorAll('[data-review-feedback]').forEach(el=>el.addEventListener('click',()=>{const f=data.feedback.find(x=>x.id===el.dataset.reviewFeedback);if(f)f.reviewed=true;save();render();toast('Feedback marcado como revisado')}));root.querySelectorAll('[data-open-student-history]').forEach(el=>el.addEventListener('click',()=>{data.studentProfileOrigin=data.page;data.profileStudentId=el.dataset.openStudentHistory;data.page='Perfil do aluno';save();render()}));document.querySelector('#feedback-student-filter')?.addEventListener('change',e=>{data.feedbackStudentFilter=e.target.value;save();render()});root.querySelectorAll('[data-feedback-action]').forEach(el=>el.addEventListener('click',()=>feedbackActionModal(el.dataset.feedbackAction)));root.querySelector('[data-action="profile-track"]')?.addEventListener('click',e=>{data.selectedTrackingStudent=e.currentTarget.dataset.student;data.trackingStudentConfirmed=true;data.page='Acompanhamento';save();render();trackModal()});
 root.querySelectorAll('[data-metric]').forEach(el=>el.addEventListener('click',()=>{data.trackingMetric=el.dataset.metric;save();render()}));root.querySelector('#tracking-student')?.addEventListener('change',e=>{data.selectedTrackingStudent=e.target.value;data.trackingStudentConfirmed=Boolean(e.target.value);save();render()});
 if(data.page==='Editor de treino')wireWorkoutEditor();
 root.querySelectorAll('[data-edit-student]').forEach(el=>el.addEventListener('click',()=>studentModal(el.dataset.editStudent)));root.querySelectorAll('[data-edit-workout]').forEach(el=>el.addEventListener('click',()=>openWorkoutEditor(el.dataset.editWorkout)));
 root.querySelectorAll('[data-delete-workout]').forEach(el=>el.addEventListener('click',()=>{if(confirm('Remover este treino?')){data.workouts=data.workouts.filter(w=>w.id!==el.dataset.deleteWorkout);save();render();toast('Treino removido')}}));root.querySelectorAll('[data-manage-workout-students]').forEach(el=>el.addEventListener('click',()=>workoutAssignmentModal(el.dataset.manageWorkoutStudents)));root.querySelectorAll('[data-view-workout-students]').forEach(el=>el.addEventListener('click',()=>viewWorkoutStudents(el.dataset.viewWorkoutStudents)));root.querySelectorAll('[data-save-student-schedule]').forEach(el=>el.addEventListener('click',()=>saveStudentSchedule(el.dataset.saveStudentSchedule)));root.querySelectorAll('[data-save-absence-limit]').forEach(el=>el.addEventListener('click',()=>{const student=studentBy(el.dataset.saveAbsenceLimit),value=root.querySelector(`[data-absence-limit="${student?.id}"]`)?.value;if(student){student.weeklyAbsenceLimit=Number(value)||1;save();render();toast('Limite semanal atualizado')}}));root.querySelectorAll('[data-scheduled-workout]').forEach(el=>el.addEventListener('click',()=>{const student=studentBy(data.studentId),workout=workoutBy(el.dataset.scheduledWorkout);if(student&&workout){data.activeWorkoutId=workout.id;data.exerciseIndex=0;save();renderStudentExercise(student,workout)}}));
 const studentSearch=document.querySelector('#student-search');if(studentSearch)studentSearch.addEventListener('input',filterStudents);const studentFilter=document.querySelector('#student-filter');if(studentFilter)studentFilter.addEventListener('change',filterStudents);const workoutSearch=document.querySelector('#workout-search');if(workoutSearch)workoutSearch.addEventListener('input',filterWorkouts);const workoutFilter=document.querySelector('#workout-filter');if(workoutFilter)workoutFilter.addEventListener('change',filterWorkouts);
 if(document.querySelector('.appearance-form'))wireAppearanceEditor();
}
function filterStudents(){const q=document.querySelector('#student-search').value.toLowerCase(),status=document.querySelector('#student-filter').value;root.querySelectorAll('[data-card-student]').forEach(c=>{const s=studentBy(c.dataset.cardStudent);c.classList.toggle('hidden',!(s.name.toLowerCase().includes(q)||s.email.toLowerCase().includes(q))||(status!=='Todos'&&s.status!==status))})}
function filterWorkouts(){const q=document.querySelector('#workout-search').value.toLowerCase(),type=document.querySelector('#workout-filter').value;root.querySelectorAll('[data-card-workout]').forEach(c=>{const w=workoutBy(c.dataset.cardWorkout);c.classList.toggle('hidden',(!w.name.toLowerCase().includes(q))||(root.querySelector('#level-filter').value && w.level!==root.querySelector('#level-filter').value)||(type!=='Todos'&&c.dataset.type!==type))})}
function downloadStudentCsvTemplate(){
 const headers=['nome','email','senha','whatsapp','objetivo','status','modalidade','valor_hora_aula','aulas_semana','valor_online_mensal','dia_pagamento','limite_faltas_semana'];
 const csv='\uFEFF'+headers.join(';')+'\r\n';
 const file=new Blob([csv],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(file);
 const link=document.createElement('a');
 link.href=url;
 link.download='forma-modelo-alunos.csv';
 link.click();
 window.setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function parseCsvRows(text){
 const firstRecord=String(text).replace(/^\uFEFF/,'').split(/[\r\n]/,1)[0]||'';
 let delimiter=';';
 let insideQuotes=false,commas=0,semicolons=0;
 for(let i=0;i<firstRecord.length;i++){
  if(firstRecord[i]==='"'){
   if(insideQuotes&&firstRecord[i+1]==='"'){i++;continue}
   insideQuotes=!insideQuotes;
  }else if(!insideQuotes&&firstRecord[i]===',')commas++;
  else if(!insideQuotes&&firstRecord[i]===';')semicolons++;
 }
 if(commas>semicolons)delimiter=',';
 const rows=[];let row=[],cell='',quoted=false;
 const source=String(text).replace(/^\uFEFF/,'');
 for(let i=0;i<source.length;i++){
  const char=source[i];
  if(char==='"'){
   if(quoted&&source[i+1]==='"'){cell+='"';i++}
   else quoted=!quoted;
  }else if(char===delimiter&&!quoted){row.push(cell.trim());cell=''}
  else if((char==='\n'||char==='\r')&&!quoted){
   if(char==='\r'&&source[i+1]==='\n')i++;
   row.push(cell.trim());
   if(row.some(value=>value!==''))rows.push(row);
   row=[];cell='';
  }else cell+=char;
 }
 row.push(cell.trim());
 if(row.some(value=>value!==''))rows.push(row);
 if(quoted)throw new Error('Há uma aspa sem fechamento no arquivo CSV.');
 return rows;
}

function normalizeCsvHeader(value){
 return String(value||'').trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\s-]+/g,'_');
}

function previewStudentCsv(text){
 const records=parseCsvRows(text);
 if(!records.length)return{error:'O arquivo está vazio.',rows:[]};
 const aliases={
  nome:'name',name:'name',nome_completo:'name',
  email:'email','e_mail':'email',whatsapp:'whatsapp',telefone:'whatsapp',celular:'whatsapp',valor_hora_aula:'hourlyRate',valor_aula:'hourlyRate',aulas_semana:'weeklyFrequency',valor_online_mensal:'onlineMonthlyRate',mensalidade_online:'onlineMonthlyRate',dia_pagamento:'paymentDay',
  senha:'password',password:'password',
  objetivo:'goal',goal:'goal',
  status:'status',
  modalidade:'modality',modality:'modality',
  limite_faltas_semana:'weeklyAbsenceLimit',faltas_semana:'weeklyAbsenceLimit',weekly_absence_limit:'weeklyAbsenceLimit'
 };
 const columns=records[0].map(header=>aliases[normalizeCsvHeader(header)]||'');
 const missing=['name','email','password'].filter(required=>!columns.includes(required));
 if(missing.length)return{error:`Colunas obrigatórias ausentes: ${missing.map(key=>({name:'nome',email:'email',password:'senha'}[key])).join(', ')}. Baixe o modelo para conferir o cabeçalho.`,rows:[]};
 const knownEmails=new Set(data.students.map(student=>student.email.trim().toLocaleLowerCase('pt-BR')));
 const rows=[];
 records.slice(1).forEach((cells,index)=>{
  const values=Object.fromEntries(columns.map((key,column)=>[key,cells[column]||'']).filter(([key])=>key));
  const errors=[];
  const name=String(values.name||'').trim(),email=String(values.email||'').trim().toLocaleLowerCase('pt-BR'),password=String(values.password||'');
  if(!name)errors.push('Nome obrigatório');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))errors.push('E-mail inválido');
  if(password.length<6)errors.push('Senha deve ter ao menos 6 caracteres');
  if(email&&knownEmails.has(email))errors.push('E-mail já cadastrado ou repetido no arquivo');
  const rawStatus=String(values.status||'Ativo').trim().toLocaleLowerCase('pt-BR');
  const status=rawStatus==='inativo'?'Inativo':rawStatus==='ativo'||!rawStatus?'Ativo':'';
  if(!status)errors.push('Status deve ser Ativo ou Inativo');
  const rawModality=String(values.modality||'Presencial').trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const modalityMap={presencial:'Presencial',online:'Online','hibrido':'Híbrido'};
  const modality=modalityMap[rawModality];
  if(!modality)errors.push('Modalidade deve ser Presencial, Online ou Híbrido');
  const rawAbsence=String(values.weeklyAbsenceLimit||'1').trim();
  const weeklyAbsenceLimit=Number(rawAbsence);
  const hourlyRate=Number(String(values.hourlyRate||'0').replace(',','.'))||0,onlineMonthlyRate=Number(String(values.onlineMonthlyRate||'0').replace(',','.'))||0,weeklyFrequency=Number(values.weeklyFrequency||'3'),paymentDay=Number(values.paymentDay||'5');
  if(hourlyRate<0||onlineMonthlyRate<0)errors.push('Valores de cobrança não podem ser negativos');
  if(!Number.isInteger(weeklyFrequency)||weeklyFrequency<1||weeklyFrequency>7)errors.push('Aulas por semana deve ser de 1 a 7');
  if(!Number.isInteger(paymentDay)||paymentDay<1||paymentDay>31)errors.push('Dia de pagamento deve ser de 1 a 31');
  if(!/^[123]$/.test(rawAbsence))errors.push('Limite de faltas deve ser 1, 2 ou 3');
  const validEmail=email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if(validEmail&&errors.length===0)knownEmails.add(email);
  rows.push({line:index+2,valid:errors.length===0,errors,student:{name,email,password,whatsapp:String(values.whatsapp||'').trim(),goal:String(values.goal||'Hipertrofia').trim()||'Hipertrofia',status,modality,weeklyAbsenceLimit,hourlyRate,weeklyFrequency,onlineMonthlyRate,paymentDay}});
 });
 return{rows};
}

function openStudentCsvImport(){
 showModal(`<div class="modal-head"><h2>Adicionar alunos em lote</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div><p class="modal-note">Use o modelo CSV para cadastrar vários alunos de uma vez. Nome, e-mail e senha são obrigatórios; os demais campos são opcionais.</p><div class="csv-import-actions"><button type="button" class="outline-btn" data-download-student-template>Baixar modelo CSV</button><label class="primary-btn csv-file-label">Selecionar arquivo<input id="student-csv-file" type="file" accept=".csv,text/csv" /></label></div><div class="csv-template-help"><strong>Colunas do modelo</strong><span>nome · email · senha · whatsapp · objetivo · status · modalidade · valor_hora_aula · aulas_semana · valor_online_mensal · dia_pagamento · limite_faltas_semana</span><small>Separe os valores por ponto e vírgula ou vírgula. Senha deve ter pelo menos 6 caracteres; valores aceitam decimal com vírgula.</small></div><div id="student-csv-preview" aria-live="polite"></div><div class="modal-foot"><button type="button" class="outline-btn" data-close>Cancelar</button><button type="button" class="primary-btn" id="confirm-student-csv" disabled>Importar alunos</button></div>`);
 let validRows=[];
 const fileInput=document.querySelector('#student-csv-file');
 const preview=document.querySelector('#student-csv-preview');
 const confirmButton=document.querySelector('#confirm-student-csv');
 document.querySelector('[data-download-student-template]')?.addEventListener('click',downloadStudentCsvTemplate);
 fileInput?.addEventListener('change',async()=>{
  const file=fileInput.files?.[0];
  if(!file)return;
  fileInput.value='';
  confirmButton.disabled=true;
  validRows=[];
  preview.innerHTML='<div class="csv-import-status">Lendo arquivo…</div>';
  try{
   const result=previewStudentCsv(await file.text());
   if(result.error){preview.innerHTML=`<div class="csv-import-error">${esc(result.error)}</div>`;return}
   validRows=result.rows.filter(row=>row.valid).map(row=>row.student);
   const invalidRows=result.rows.filter(row=>!row.valid);
   const sample=result.rows.slice(0,8);
   preview.innerHTML=`<div class="csv-import-summary"><strong>${validRows.length} prontos para importar</strong><span>${invalidRows.length} com problema · ${result.rows.length} linhas lidas</span></div>${result.rows.length?`<div class="csv-import-table-wrap"><table class="csv-import-table"><thead><tr><th>Linha</th><th>Aluno</th><th>Situação</th></tr></thead><tbody>${sample.map(row=>`<tr><td>${row.line}</td><td>${esc(row.student.name||'—')}<small>${esc(row.student.email||'')}</small></td><td class="${row.valid?'csv-valid':'csv-invalid'}">${row.valid?'Pronto':esc(row.errors.join(' · '))}</td></tr>`).join('')}</tbody></table></div>${result.rows.length>sample.length?`<small class="csv-import-more">Prévia de ${sample.length} das ${result.rows.length} linhas.</small>`:''}${invalidRows.length?'<p class="form-hint">Linhas inválidas e e-mails duplicados serão ignorados. Corrija o CSV e selecione-o novamente para incluí-los.</p>':''}`:'<div class="csv-import-error">O arquivo tem cabeçalho, mas nenhuma linha de aluno.</div>'}`;
   confirmButton.textContent=`Importar ${validRows.length} aluno${validRows.length===1?'':'s'}`;
   confirmButton.disabled=validRows.length===0;
  }catch(error){
   preview.innerHTML=`<div class="csv-import-error">Não foi possível ler o arquivo: ${esc(error.message||'verifique se é um CSV válido.')}</div>`;
  }
 });
 confirmButton?.addEventListener('click',()=>{
  if(!validRows.length)return;
  const colors=['lime','blue','purple'];
  const imported=validRows.map((student,index)=>({id:`s${Date.now()}-${index}`,color:colors[(data.students.length+index)%colors.length],initials:initials(student.name),workout:'',...student}));
  data.students.unshift(...imported);
  save();closeModal();render();toast(`${imported.length} aluno${imported.length===1?'':'s'} adicionado${imported.length===1?'':'s'}`);
 });
}

function studentModal(id){
 const student=id?studentBy(id):null;
 const modality=student?.modality||'Presencial';
 showModal(`<div class="modal-head"><h2>${student?'Editar aluno':'Adicionar aluno'}</h2><button class="icon-btn" data-close aria-label="Fechar">${icon('x','button-icon')}</button></div><div class="modal-sub">${student?'Atualize as informações de acesso e acompanhamento.':'Crie o acesso do aluno ao seu app de treinos.'}</div><form id="student-form"><div class="field"><label>Nome completo</label><input name="name" required value="${esc(student?.name||'')}" placeholder="Ex.: Ana Souza" /></div><div class="field-row"><div class="field"><label>E-mail</label><input name="email" type="email" required value="${esc(student?.email||'')}" placeholder="aluno@example.com" /></div><div class="field"><label>Telefone / WhatsApp com DDD</label><input name="whatsapp" type="tel" value="${esc(student?.whatsapp||'')}" placeholder="(85) 99999-9999" /></div></div><div class="field-row"><div class="field"><label>Senha de acesso</label><input name="password" ${student?'':'required'} value="${esc(student?.password||'')}" placeholder="Mínimo 6 caracteres" /></div><div class="field"><label>Objetivo</label><select name="goal"><option ${student?.goal==='Hipertrofia'?'selected':''}>Hipertrofia</option><option ${student?.goal==='Emagrecimento'?'selected':''}>Emagrecimento</option><option ${student?.goal==='Condicionamento'?'selected':''}>Condicionamento</option><option ${student?.goal==='Saúde e bem-estar'?'selected':''}>Saúde e bem-estar</option></select></div></div><div class="field-row"><div class="field"><label>Status</label><select name="status"><option ${!student||student.status==='Ativo'?'selected':''}>Ativo</option><option ${student?.status==='Inativo'?'selected':''}>Inativo</option></select></div><div class="field"><label>Modalidade</label><select name="modality" id="student-modality"><option value="Presencial" ${modality==='Presencial'?'selected':''}>Presencial</option><option value="Online" ${modality==='Online'?'selected':''}>Online</option><option value="Híbrido" ${modality==='Híbrido'?'selected':''}>Híbrido</option></select></div></div><div class="field"><label>Faltas permitidas por semana</label><select name="weeklyAbsenceLimit">${[1,2,3].map(count=>`<option value="${count}" ${(Number(student?.weeklyAbsenceLimit)||1)===count?'selected':''}>${count} ${count===1?'falta':'faltas'}</option>`).join('')}</select></div>${intakeModelField(student)}<section class="student-billing-fields"><div class="student-billing-heading"><strong>Financeiro</strong><span>Valor previsto da cobrança mensal.</span></div><div class="field-row" data-billing-in-person><div class="field"><label>Valor por hora/aula (R$)</label><input name="hourlyRate" type="number" min="0" step="0.01" value="${esc(student?.hourlyRate??'')}" placeholder="Ex.: 80,00" /></div><div class="field"><label>Aulas presenciais por semana</label><input name="weeklyFrequency" type="number" min="1" max="7" step="1" value="${esc(student?.weeklyFrequency??'3')}" /></div></div><div class="field" data-billing-online><label>Valor mensal do acompanhamento online (R$)</label><input name="onlineMonthlyRate" type="number" min="0" step="0.01" value="${esc(student?.onlineMonthlyRate??'')}" placeholder="Ex.: 350,00" /></div><div class="field"><label>Dia de vencimento</label><input name="paymentDay" type="number" min="1" max="31" step="1" value="${esc(student?.paymentDay||5)}" required /><small>Em meses mais curtos, o vencimento será ajustado para o último dia do mês.</small></div><p class="form-hint">Presencial: valor da aula × frequência semanal × 4 semanas. Online: valor mensal fixo. Híbrido: soma dos dois.</p></section><div class="modal-foot" style="justify-content:space-between">${student?`<button type="button" class="danger-btn" data-remove-student="${esc(student.id)}">Remover aluno</button>`:'<span></span>'}<div style="display:flex;gap:8px"><button type="button" class="outline-btn" data-close>Cancelar</button><button class="primary-btn">${student?'Salvar alterações':'Criar aluno'}</button></div></div></form>`);
 const form=document.querySelector('#student-form'),modalityField=form.elements.modality;
 const syncBillingFields=()=>{
  const inPerson=form.querySelector('[data-billing-in-person]'),online=form.querySelector('[data-billing-online]');
  inPerson.classList.toggle('hidden',modalityField.value==='Online');
  online.classList.toggle('hidden',modalityField.value==='Presencial');
 };
 modalityField.addEventListener('change',syncBillingFields);syncBillingFields();
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const values=Object.fromEntries(new FormData(form));
  const target=student||{id:`s${Date.now()}`,color:['lime','blue','purple'][data.students.length%3]};
  Object.assign(target,values,{initials:initials(values.name),hourlyRate:Number(values.hourlyRate)||0,weeklyFrequency:Number(values.weeklyFrequency)||0,onlineMonthlyRate:Number(values.onlineMonthlyRate)||0,paymentDay:Number(values.paymentDay)||5,whatsapp:values.whatsapp.trim()});
  if(!student)data.students.unshift(target);
  save();closeModal();render();toast(student?'Dados do aluno atualizados':'Aluno criado com acesso');
 });
 document.querySelector('[data-remove-student]')?.addEventListener('click',()=>{
  if(!confirm(`Remover ${student.name} e seu acesso?`))return;
  data.students=data.students.filter(item=>item.id!==student.id);
  data.workouts.forEach(workout=>workout.students=workout.students.filter(studentId=>studentId!==student.id));
  save();closeModal();render();toast('Aluno removido');
 });
}
function openWorkoutEditor(id,studentId=''){if(studentId && data.page==='Alunos')data.studentProfileOrigin='Alunos';data.editingPlanStudent=studentId;data.editingWorkoutId=id||'';data.page='Editor de treino';save();render()}
function workoutEditorPage(){
 const student=studentBy(data.editingPlanStudent),workout=assignedPlan(workoutBy(data.editingWorkoutId),student?.id),exercises=workout?.exercises.map(ex=>student?studentExercise(student.id,workout.id,ex):ex)||[newExerciseDefaults(student)],expiryMode=workout?.expiryMode||'none';
 return `<div class="workout-editor-page"><div class="page-heading"><div><div class="eyebrow">PLANEJAMENTO · ${workout?'EDIÇÃO':'NOVO PLANO'}</div><h1>${student?'Editar ficha de '+esc(student.name):workout?'Editar treino':'Criar treino'}</h1><p>${student?esc(workout.name)+' · As alterações se aplicam somente a este aluno.':'Monte a rotina e atribua a um ou mais alunos.'}</p></div><button type="button" class="outline-btn" data-cancel-workout>${icon('chevron-left','button-icon')} ${student?'Voltar ao aluno':'Voltar aos treinos'}</button></div><form id="workout-form"><section class="panel workout-basics" ${student?'hidden':''}><div class="workout-section-heading"><div><span class="eyebrow">01 · INFORMAÇÕES</span><h2>Sobre o treino</h2></div><span class="tag">Plano de treino</span></div><div class="field-row"><div class="field"><label>Nome do treino</label><input name="name" required value="${esc(workout?.name||'')}" placeholder="Ex.: Treino A · Inferiores" /></div><div class="field"><label>Foco do treino</label><input name="focus" value="${esc(workout?.focus||'')}" placeholder="Ex.: Força e hipertrofia" /></div></div><div class="field-row"><div class="field"><label>Duração estimada (minutos)</label><input name="duration" type="number" min="1" value="${workout?.duration||45}" /></div><div class="field"><label for="workout-level">Classificação</label><input id="workout-level" name="level" list="workout-levels" value="${esc(workout?.level||'Intermediário')}" required><datalist id="workout-levels">${[...new Set(['Iniciante','Intermediário','Avançado',...data.workouts.map(w=>w.level).filter(Boolean)])].map(level=>`<option value="${esc(level)}"></option>`).join('')}</datalist></div></div><div class="field-row"><div class="field"><label>Validade do treino</label><select name="expiryMode" id="workout-expiry-mode"><option value="none" ${expiryMode==='none'?'selected':''}>Sem prazo</option><option value="date" ${expiryMode==='date'?'selected':''}>Até uma data</option><option value="sessions" ${expiryMode==='sessions'?'selected':''}>Por quantidade de sessões</option></select></div><div class="field" data-expiry-date><label>Válido até</label><input name="expiryDate" type="date" value="${esc(workout?.expiryDate||'')}" /></div><div class="field" data-expiry-sessions><label>Número de sessões</label><input name="maxSessions" type="number" min="1" step="1" value="${esc(workout?.maxSessions||'')}" placeholder="Ex.: 12" /></div></div><p class="form-hint">A validade por sessões é contada para cada aluno quando ele conclui o treino.</p></section><section class="panel workout-assignment" ${student?'hidden':''}><div class="workout-section-heading"><div><span class="eyebrow">02 · DISTRIBUIÇÃO</span><h2>Atribuir a alunos</h2><p>Busque pelo nome e selecione um ou mais alunos.</p></div><span class="tag gray" id="selected-student-count">Nenhum aluno</span></div><div class="search-wrap assign-search">${icon('search','search-icon')}<input id="workout-student-search" type="search" placeholder="Buscar pelo nome do aluno..." autocomplete="off" /></div><div class="checkbox-list" id="student-suggestions">${data.students.map(student=>`<label class="check-option" data-student-option data-student-name="${esc(student.name.toLowerCase())}"><input type="checkbox" name="students" value="${esc(student.id)}" ${workout?.students.includes(student.id)?'checked':''}><span>${esc(student.name)}</span></label>`).join('')||'<span class="form-hint">Cadastre alunos primeiro.</span>'}</div><span class="form-hint">Treinos com vários alunos podem ser personalizados individualmente no perfil de cada um.</span></section><section class="workout-exercises-section"><div class="workout-section-heading"><div><span class="eyebrow">03 · PROGRAMAÇÃO</span><h2>Exercícios</h2><p>Configure músculos, séries, repetições, descanso e vídeos.</p></div><span class="tag" id="exercise-count">${exercises.length} exercícios</span></div>${permissionEditor(workout)}<button type="button" class="outline-btn" data-edit-presets>Personalizar opções de prescrição</button><datalist id="exercise-catalog">${exerciseCatalog.map(name=>`<option value="${esc(name)}"></option>`).join('')}</datalist><div id="exercise-fields">${exercises.map((exercise,index)=>exerciseFields(exercise,index)).join('')}</div><button type="button" class="outline-btn add-exercise-page" id="add-exercise">${icon('plus','button-icon')} Adicionar exercício</button></section><div class="workout-editor-actions"><button type="button" class="outline-btn" data-cancel-workout>Cancelar</button><button class="primary-btn" data-save-workout>${workout?'Salvar alterações':'Criar treino'}</button></div></form></div>`;
}
function wireWorkoutEditor(){root.querySelector('[data-edit-presets]').onclick=()=>editWorkoutPresets(studentBy(data.editingPlanStudent));const w=workoutBy(data.editingWorkoutId),search=root.querySelector('#workout-student-search'),suggestions=root.querySelector('#student-suggestions'),count=root.querySelector('#selected-student-count'),fields=root.querySelector('#exercise-fields'),form=root.querySelector('#workout-form'),expiryMode=form.querySelector('#workout-expiry-mode');const individual=studentBy(data.editingPlanStudent);
if(individual)form.querySelectorAll('.workout-basics input,.workout-basics select,.workout-assignment input').forEach(el=>el.disabled=true);
const leaveEditor=()=>{data.editingWorkoutId='';data.editingPlanStudent='';data.page=individual?'Perfil do aluno':'Treinos';if(individual)data.profileStudentId=individual.id;save();render();};
const syncExpiryFields=()=>{const usesDate=expiryMode.value==='date',usesSessions=expiryMode.value==='sessions',dateField=form.querySelector('[data-expiry-date]'),sessionField=form.querySelector('[data-expiry-sessions]');dateField.classList.toggle('hidden',!usesDate);sessionField.classList.toggle('hidden',!usesSessions);dateField.querySelector('input').required=usesDate;sessionField.querySelector('input').required=usesSessions};expiryMode.addEventListener('change',syncExpiryFields);syncExpiryFields();const updateCount=()=>{if(count){const n=root.querySelectorAll('#student-suggestions input:checked').length;count.textContent=n?`${n} aluno${n===1?' selecionado':'s selecionados'}`:'Nenhum aluno'}};search?.addEventListener('input',()=>{const term=search.value.trim().toLowerCase();suggestions.querySelectorAll('[data-student-option]').forEach(option=>option.classList.toggle('hidden',!option.dataset.studentName.includes(term)))});let draggedEntry=null,dragPointer=null;const refreshExerciseIndexes=()=>{fields.querySelectorAll('.exercise-entry').forEach((entry,index)=>{const label=entry.querySelector('.exercise-index-label'),handle=entry.querySelector('[data-drag-handle]');if(label)label.textContent=`EXERCÍCIO ${index+1}`;if(handle)handle.setAttribute('aria-label',`Reordenar exercício ${index+1}`)});updateExerciseCount()};fields.addEventListener('pointerdown',event=>{const handle=event.target.closest('[data-drag-handle]');if(!handle)return;draggedEntry=handle.closest('.exercise-entry');dragPointer=event.pointerId;draggedEntry.classList.add('is-dragging');handle.setPointerCapture?.(event.pointerId);event.preventDefault()});document.addEventListener('pointermove',event=>{if(!draggedEntry||event.pointerId!==dragPointer)return;const target=document.elementFromPoint(event.clientX,event.clientY)?.closest('.exercise-entry');if(!target||target===draggedEntry)return;fields.querySelectorAll('.is-drop-target').forEach(entry=>entry.classList.remove('is-drop-target'));target.classList.add('is-drop-target');const rect=target.getBoundingClientRect();fields.insertBefore(draggedEntry,event.clientY<rect.top+rect.height/2?target:target.nextSibling)});const finishExerciseDrag=event=>{if(!draggedEntry||event.pointerId!==dragPointer)return;draggedEntry.classList.remove('is-dragging');fields.querySelectorAll('.is-drop-target').forEach(entry=>entry.classList.remove('is-drop-target'));draggedEntry=null;dragPointer=null;refreshExerciseIndexes()};document.addEventListener('pointerup',finishExerciseDrag);document.addEventListener('pointercancel',finishExerciseDrag);fields.addEventListener('keydown',event=>{const handle=event.target.closest('[data-drag-handle]');if(!handle||!['ArrowUp','ArrowDown'].includes(event.key))return;event.preventDefault();const entry=handle.closest('.exercise-entry'),next=event.key==='ArrowUp'?entry.previousElementSibling:entry.nextElementSibling;if(next)fields.insertBefore(entry,event.key==='ArrowUp'?next:next.nextSibling);refreshExerciseIndexes();handle.focus()});fields.addEventListener('input',e=>{if(e.target.matches('[name="exname"]')){const entry=e.target.closest('.exercise-entry'),box=entry.querySelector('[data-exercise-suggestions]'),term=e.target.value.trim().toLowerCase();if(!term){box.innerHTML='';return}const found=exerciseCatalog.filter(name=>name.toLowerCase().includes(term)&&name.toLowerCase()!==term).slice(0,5);box.innerHTML=found.map(name=>`<button type="button" class="exercise-suggestion" data-exercise-choice="${esc(name)}">${esc(name)}<span>Banco local</span></button>`).join('')}});fields.addEventListener('click',e=>{const choice=e.target.closest('[data-exercise-choice]');if(choice){const entry=choice.closest('.exercise-entry');entry.querySelector('[name="exname"]').value=choice.dataset.exerciseChoice;const muscleField=entry.querySelector('[name="muscles"]');if(!muscleField.value)muscleField.value=suggestedMuscles(choice.dataset.exerciseChoice).join(', ');entry.querySelector('[data-exercise-suggestions]').innerHTML='';return}if(e.target.closest('[data-remove-exercise]')){e.target.closest('.exercise-entry').remove();updateExerciseCount()}});fields.addEventListener('change',e=>{if(e.target.matches('[name="videoFile"]')){const entry=e.target.closest('.exercise-entry'),file=e.target.files[0];if(file){entry.querySelector('[name="video"]').value='';entry.querySelector('[data-video-name]').textContent=file.name}}});fields.addEventListener('input',e=>{if(e.target.matches('[name="video"]')&&e.target.value){const entry=e.target.closest('.exercise-entry');entry.querySelector('[name="videoFile"]').value='';entry.querySelector('[data-video-name]').textContent='Link de vídeo selecionado'}});suggestions?.addEventListener('change',updateCount);updateCount();let exerciseCount=exercisesCount();function exercisesCount(){return fields.querySelectorAll('.exercise-entry').length}function updateExerciseCount(){const badge=root.querySelector('#exercise-count');if(badge)badge.textContent=`${exercisesCount()} exercícios`}root.querySelector('#add-exercise').addEventListener('click',()=>{fields.insertAdjacentHTML('beforeend',exerciseFields(newExerciseDefaults(individual),exercisesCount()));updateExerciseCount();fields.lastElementChild?.scrollIntoView({behavior:'smooth',block:'center'})});root.querySelectorAll('[data-cancel-workout]').forEach(button=>button.addEventListener('click',leaveEditor));form.addEventListener('submit',async e=>{e.preventDefault();const submit=form.querySelector('[data-save-workout]');if(submit.disabled)return;submit.disabled=true;submit.textContent='Salvando…';try{const fd=new FormData(form),ex=await Promise.all([...form.querySelectorAll('.exercise-entry')].map(async el=>{const name=el.querySelector('[name="exname"]').value.trim();if(!name)return null;const restSeconds=Math.max(0,Number(el.querySelector('[name="restSeconds"]').value)||0),video=el.querySelector('[name="video"]').value.trim(),file=el.querySelector('[name="videoFile"]').files[0];let videoId=el.dataset.videoId||'';if(file){if(!file.type.startsWith('video/'))throw new Error('Escolha um arquivo de vídeo válido.');videoId=await saveLocalVideo(file)}if(video)videoId='';const setCount=Math.max(1,Number(el.querySelector('[name="setCount"]').value)||3),target=el.querySelector('[name="repCount"]').value,repCount=Number(target.split('-')[0]);const muscles=normalizeExerciseMuscles(el.querySelector('[name="muscles"]').value,name);const originalIndex=el.dataset.originalIndex;
const base=originalIndex!=='' && w?assignedPlan(w,individual?.id).exercises[Number(originalIndex)]:null;
const original=individual && base?studentExercise(individual.id,w.id,base):base;
const unit=/\d\s*s\b/i.test(original?.sets||'')?'s':'';
return {...(original||{}),name,muscles,setCount,repCount,repRange:target.includes('-')?target:'',sets:`${setCount} × ${target}${unit}`,restSeconds,rest:`${restSeconds}s`,video,videoId}}));const cleanExercises=ex.filter(Boolean);if(!cleanExercises.length)throw new Error('Adicione pelo menos um exercício.');const permissions=Object.fromEntries(Object.values(sessionPermissionFields).map(field=>[field,fd.has(field)]));
if(individual){
 if(!w?.students.includes(individual.id))throw new Error('Este treino já não está atribuído ao aluno.');
 const old=individual.planExercises,oldPermissions=individual.planPermissions,oldAdjustments=data.studentAdjustments;
 const overrides=Object.fromEntries(Object.entries(permissions).filter(([field,value])=>value!==(w[field]!==false)));
 individual.planPermissions={...oldPermissions,[w.id]:overrides};
 individual.planExercises={...old,[w.id]:cleanExercises};
 const prefix=studentAdjustmentKey(individual.id,w.id,'');
 data.studentAdjustments=Object.fromEntries(Object.entries(oldAdjustments).filter(([key])=>!key.startsWith(prefix)));
 try{save();}catch(error){individual.planExercises=old;individual.planPermissions=oldPermissions;data.studentAdjustments=oldAdjustments;throw error;}
 leaveEditor();toast('Ficha individual atualizada');return;
}const mode=fd.get('expiryMode')||'none',expiryDate=fd.get('expiryDate')||'',maxSessions=Number(fd.get('maxSessions'))||0;if(mode==='date'&&!expiryDate)throw new Error('Informe até quando o treino será válido.');if(mode==='sessions'&&maxSessions<1)throw new Error('Informe o número de sessões para este treino.');const selectedStudentIds=fd.getAll('students'),prospectiveId=w?.id||'';for(const studentId of selectedStudentIds){const planned=Object.values(getStudentSchedule(studentId)).filter(value=>value!=='rest');if(planned.length>=6&&!planned.includes(prospectiveId))throw new Error(`${studentBy(studentId)?.name||'O aluno'} já tem seis treinos na semana. Ajuste a agenda antes de atribuir outro.`)}const target=w||{id:'w'+Date.now()};Object.assign(target,{name:fd.get('name'),focus:fd.get('focus')||'Treino personalizado',duration:Number(fd.get('duration'))||45,...permissions,level:String(fd.get('level')).trim()||'Intermediário',students:fd.getAll('students'),exercises:cleanExercises,expiryMode:mode,expiryDate:mode==='date'?expiryDate:'',maxSessions:mode==='sessions'?maxSessions:0});if(!w)data.workouts.unshift(target);data.students.forEach(st=>{if(target.students.includes(st.id))st.workout=target.name;else if(st.workout===w?.name)st.workout='Sem treino atribuído'});data.page='Treinos';data.editingWorkoutId='';save();render();toast(w?'Treino atualizado':'Treino criado e atribuído')}catch(error){toast(error.message||'Não foi possível salvar o treino');submit.disabled=false;submit.textContent=w?'Salvar alterações':'Criar treino'}})}
function exerciseFields(exercise,index){
 const p=workoutPresets(studentBy(data.editingPlanStudent));
 const restSeconds=plannedRestSeconds(exercise),attached=exercise.videoId?'Vídeo enviado':exercise.video?'Link de vídeo salvo':'',muscles=normalizeExerciseMuscles(exercise.muscles,exercise.name).join(', ');
 return `<div class="exercise-entry" data-original-index="${exercise.name?index:''}" data-video-id="${esc(exercise.videoId||'')}" style="border:1px solid var(--line);border-radius:9px;padding:12px;margin-bottom:9px"><div class="exercise-entry-head"><span class="exercise-index-label">EXERCÍCIO ${index+1}</span><button type="button" class="trash-btn" data-remove-exercise aria-label="Remover exercício" title="Remover exercício"><i data-lucide="trash-2" class="ui-icon" aria-hidden="true"></i></button></div><div class="field"><label>Nome do exercício</label><input name="exname" list="exercise-catalog" value="${esc(exercise.name)}" placeholder="Digite para buscar no banco de exercícios" autocomplete="off" /><div class="exercise-suggestions" data-exercise-suggestions></div></div><div class="field"><label>Músculos trabalhados</label><input name="muscles" value="${esc(muscles)}" placeholder="Ex.: Quadríceps, glúteos" /><small>Separe os grupos musculares com vírgula. Sugestões aparecem para exercícios conhecidos.</small></div><div class="field-row">${presetField('setCount',p.setCount,plannedSetCount(exercise))}${timedExercise(exercise)?`<label class="field preset-field"><span>Duração por série (segundos)</span><input name="repCount" type="number" min="1" max="999" required value="${plannedRepCount(exercise)}"></label>`:presetField('repCount',p.repCount,repTarget(exercise))}</div>${presetField('restSeconds',p.restSeconds,restSeconds)}<div class="field"><label>Vídeo demonstrativo <span class="optional">opcional</span></label><input name="video" type="url" value="${esc(exercise.video||'')}" placeholder="Cole um link do vídeo" /><div class="video-upload-row"><label class="file-upload-button">${icon('plus','button-icon')} Enviar vídeo<input name="videoFile" type="file" accept="video/mp4,video/webm,video/quicktime" /></label><span class="form-hint" data-video-name>${attached||'Opcional · este exercício pode ficar sem vídeo'}</span></div></div></div>`;
}
function showModal(html){document.querySelector('.modal-backdrop')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true">${html}</section></div>`);document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));document.querySelector('.modal-backdrop').addEventListener('click',e=>{if(e.target.classList.contains('modal-backdrop'))closeModal()})}function closeModal(){document.querySelector('.modal-backdrop')?.remove()}
function saveBrand() {
 const draft = getAppearanceDraft();
 const brand = {...data.brand, ...draft, name: draft.name.trim() || 'Alpe', coach: draft.coach.trim() || 'Personal'};
 const now = new Date();
 const entry = {id: 'a'+now.getTime(), summary: 'Identidade visual atualizada', user: brand.coach,
   date: localDateKey(), time: new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit'}).format(now),
   source: {image:'Sugestão de imagem',generated:'Cor secundária gerada'}[appearanceSource] || 'Edição manual'};
 const next = {...data, brand, appearanceAudit: [...data.appearanceAudit, entry].slice(-20)};
 try {
   localStorage.setItem(demoStorageKey, JSON.stringify(next));
 } catch {
   toast('Não foi possível salvar neste navegador. Verifique o espaço disponível ou use logos menores.');
   return;
 }
 data = next;
 appearanceDraft = null;
 appearanceSource = 'manual';
 render();
 toast('Identidade visual salva');
}
function renderStudent(){if(signedInAs!=='coach' && new URL(location.href).searchParams.has('water-reminder'))data.studentTab='Perfil';applyStudentTheme();clearInterval(restTimerInterval);restTimerInterval=null;document.title=`${data.brand.name} — Área do aluno`;const s=studentBy(data.studentId)||data.students[0];if(!s){root.innerHTML='<div class="login-screen"><div class="login-card"><h1>Sem alunos cadastrados</h1><p>Peça ao seu personal para criar seu acesso.</p><button class="primary-btn" data-action="exit-student">Voltar ao painel do personal</button></div></div>';root.querySelector('[data-action="exit-student"]').onclick=exitStudent;return}const todayKey=weekDays[(new Date().getDay()+6)%7][0],todayPlan=workoutBy(getStudentSchedule(s.id)[todayKey]);const w=assignedPlan(todayPlan,s.id);const tab=data.studentTab||'Início';const header=`<header class="student-header"><div class="student-brand">${brandMark(studentTheme(s.id))}</div><div class="student-header-actions"><button class="icon-btn student-theme-toggle" data-action="student-theme" aria-label="Alternar para tema ${studentTheme(s.id)==='dark'?'claro':'escuro'}">${studentTheme(s.id)==='dark'?appIcon('sun'):appIcon('moon')}</button><button class="icon-btn" data-action="student-profile" aria-label="Perfil">${initials(s.name)}</button></div></header>`;let body=tab==='Início'?studentHome(s,w):tab==='Treinos'?studentWorkouts(s,w):tab==='Evolução'?studentProgress(s):tab==='Indicações'?indicationsPage(s):studentProfile(s);root.innerHTML=`<div class="student-app" style="--p:${esc(data.brand.color)}"><div class="student-frame">${header}${tab==='Início'||tab==='Treinos'?studentExpiryPanel(s):''}${resumeCards(s)}${body}<nav class="bottom-nav" aria-label="Navegação do aluno"><button data-stab="Início" class="${tab==='Início'?'active':''}"><span class="mobile-nav-icon">${coachNavIcon('Visão geral')}</span>Início</button><button data-stab="Treinos" class="${tab==='Treinos'?'active':''}"><span class="mobile-nav-icon">${coachNavIcon('Treinos')}</span>Treinos</button><button data-stab="Evolução" class="${tab==='Evolução'?'active':''}"><span class="mobile-nav-icon">${coachNavIcon('Acompanhamento')}</span>Evolução</button><button data-stab="Indicações" class="${tab==='Indicações'?'active':''}"><span class="mobile-nav-icon">${coachNavIcon('Indicações')}</span>Indicações</button><button data-stab="Perfil" class="${tab==='Perfil'?'active':''}"><span class="mobile-nav-icon">${coachNavIcon('Perfil')}</span>Perfil</button></nav></div></div>`;root.querySelectorAll('[data-stab]').forEach(b=>b.onclick=()=>setStudentTab(b.dataset.stab));root.querySelectorAll('[data-attendance]').forEach(b=>b.onclick=()=>markAttendance(s.id,b.dataset.date,b.dataset.workout,b.dataset.attendance));root.querySelector('[data-action="student-profile"]')?.addEventListener('click',()=>{setStudentTab('Perfil')});root.querySelector('[data-action="student-theme"]')?.addEventListener('click',()=>setStudentThemeMode(s.id,studentTheme(s.id)==='dark'?'light':'dark'));root.querySelector('[data-student-theme-mode]')?.addEventListener('change',event=>setStudentThemeMode(s.id,event.target.value));root.querySelector('[data-action="exit-student"]')?.addEventListener('click',exitStudent);root.querySelector('[data-edit-intake]')?.addEventListener('click',()=>{
 showModal(`<div class="modal-head"><h2>Editar anamnese</h2><button class="icon-btn" aria-label="Fechar" data-close>${icon('x')}</button></div>${intakeForm(s)}`);
 wireIntake(document.querySelector('[data-intake-form]'),s);
});
wireReportExports();
root.querySelector('[data-action="start-workout"]')?.addEventListener('click',()=>renderStudentExercise(s,w));
root.querySelectorAll('[data-play],[data-student-workout],[data-scheduled-workout]').forEach(button=>button.onclick=()=>{
 const id=button.dataset.workout||button.dataset.studentWorkout||button.dataset.scheduledWorkout||w?.id;
 renderStudentExercise(s,workoutBy(id),button.hasAttribute('data-play')?Number(button.dataset.play):undefined);
});
root.querySelector('[data-action="sign-out"]')?.addEventListener('click',signOut);wireStudentExpiry(s);wireWaterReminder()}
function studentHome(student,workout){
 const exercises=workout?workout.exercises.map(exercise=>studentExercise(student.id,workout.id,exercise)):[],todayLabel=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'2-digit',month:'long'}).format(new Date());
 return `<main><section class="student-greeting"><span>${todayLabel}</span><h1>Olá, ${esc(student.name.split(' ')[0])}</h1></section>${workout?`<section class="today-card"><div class="today-label">SEU TREINO DE HOJE</div><h2>${esc(workout.name)}</h2><p>${esc(workout.focus)}</p>${workoutMuscleGroups(workout).length?`<p class="student-muscle-summary">${workoutMuscleGroups(workout).map(esc).join(' · ')}</p>`:''}<div class="today-meta"><span>${appIcon('clock')} Previsão do personal · ${workout.duration} min</span><span>${appIcon('list')} ${exercises.length} exercícios</span></div><button class="primary-btn" data-action="start-workout">Começar treino &nbsp;${icon('chevron-right','button-icon')}</button></section>`:`<section class="today-card"><div class="today-label">HOJE</div><h2>${data.workouts.some(plan=>plan.students.includes(student.id))?'Dia de descanso':'Bem-vindo ao seu app'}</h2><p>${data.workouts.some(plan=>plan.students.includes(student.id))?'Hoje não há treino programado. Confira sua agenda semanal para ver o próximo.':'Seu personal ainda está preparando sua rotina.'}</p></section>`}${weeklyAttendanceList(student)}<section class="student-section"><div class="student-section-head"><h3>Exercícios do treino de hoje</h3><button data-stab="Treinos">Ver treino</button></div>${exercises.map((base,index)=>{const exercise=studentExercise(student.id,workout.id,base),muscles=normalizeExerciseMuscles(exercise.muscles,exercise.name);return `<div class="exercise-card ${exercise.pausedForReview?'exercise-paused':''}"><div class="exercise-visual">${String(index+1).padStart(2,'0')}</div><div class="exercise-text"><strong>${esc(exercise.name)}</strong><span>${plannedSetCount(exercise)} séries × ${esc(repTarget(exercise))} ${timedExercise(exercise)?'s':'repetições'} · ${plannedRestSeconds(exercise)} s de descanso</span>${muscles.length?`<small class="student-muscle-label">${muscles.map(esc).join(' · ')}</small>`:''}${exercise.coachAdjustment?`<small class="student-adjustment-inline">${esc(exercise.coachAdjustment)}</small>`:''}</div><button class="video-btn" data-play="${index}" aria-label="Abrir exercício">${appIcon('play')}</button></div>`}).join('')||'<p style="font-size:0.75rem;color:#7d877f">Hoje não há treino programado. Confira sua agenda para ver o próximo treino.</p>'}</section></main>`;
}
function studentWorkouts(student){
 const assigned=data.workouts.filter(workout=>workout.students.includes(student.id)).map(w=>assignedPlan(w,student.id));
 if(!assigned.length)return `<main class="student-page"><div class="student-page-heading"><h1>Meus treinos</h1><p>Suas rotinas personalizadas.</p></div><div class="student-empty-track">Nenhum treino atribuído no momento.</div></main>`;
 return `<main class="student-page"><div class="student-page-heading"><h1>Meus treinos</h1><p>Seus planos personalizados pelo ${esc(data.brand.coach)}.</p></div>${assigned.map(plan=>{
  const muscles=workoutMuscleGroups(plan);
  return `<section class="student-workout-group"><div class="today-card" style="min-height:160px"><div class="today-label">${esc(plan.level||'TREINO').toUpperCase()}</div><h2>${esc(plan.name)}</h2><p>${esc(plan.focus)}</p>${muscles.length?`<p class="student-muscle-summary">${muscles.map(esc).join(' · ')}</p>`:''}<div class="today-meta"><span>${appIcon('clock')} Previsão do personal · ${plan.duration} min</span><span>${appIcon('list')} ${plan.exercises.length} exercícios</span></div><button class="primary-btn" data-student-workout="${esc(plan.id)}">Abrir treino ${icon('chevron-right','button-icon')}</button>${shareWorkout(plan,student)}</div><section class="student-section"><div class="student-section-head"><h3>Exercícios</h3><span style="font-size:0.6875rem;color:#89928a">${plan.exercises.length} movimentos</span></div>${plan.exercises.map((base,index)=>{const exercise=studentExercise(student.id,plan.id,base),exerciseMuscles=normalizeExerciseMuscles(exercise.muscles,exercise.name);return `<div class="exercise-card ${exercise.pausedForReview?'exercise-paused':''}"><div class="exercise-visual">${String(index+1).padStart(2,'0')}</div><div class="exercise-text"><strong>${esc(exercise.name)}</strong><span>${plannedSetCount(exercise)} séries × ${esc(repTarget(exercise))} ${timedExercise(exercise)?'s':'repetições'} · ${plannedRestSeconds(exercise)} s entre séries</span>${exerciseMuscles.length?`<small class="student-muscle-label">${exerciseMuscles.map(esc).join(' · ')}</small>`:''}${exercise.coachAdjustment?`<small class="student-adjustment-inline">Orientação do personal: ${esc(exercise.coachAdjustment)}</small>`:''}${exercise.pausedForReview?'<small class="student-adjustment-inline">Pausado: converse com seu personal antes de fazer este exercício.</small>':''}</div><button class="video-btn" data-play="${index}" data-workout="${esc(plan.id)}" aria-label="Abrir exercício">${appIcon('play')}</button></div>`}).join('')}</section></section>`;
 }).join('')}${studentScheduleSummary(student)}</main>`;
}
function renderStudentExercise(s,w,requestedIndex){
 w=assignedPlan(w,s.id);
 if(!w?.students.includes(s.id) || !w.exercises.length) return;
 clearInterval(restTimerInterval);
 const sessions=(data.trainingSessions ||= {});
 const workouts=(sessions[s.id] ||= {});
 const session=(workouts[w.id] ||= {index:0,drafts:{},startedAt:Date.now()});
 const index=Math.max(0,Math.min(requestedIndex ?? session.index,w.exercises.length-1));
 session.index=index;
 const baseExercise=w.exercises[index], x=studentExercise(s.id,w.id,baseExercise);
 const key=`${s.id}|${w.id}|${index}`, today=localDateKey();
 const draftKey=JSON.stringify([index,baseExercise.name]);
 const draft=(session.drafts[draftKey] ||= {});
 const presets=workoutPresets(s),allowed=sessionPermissions(w),target=sessionPrescription(x,draft,allowed);
 const sessionReps=target.repRange,plannedReps=sessionReps.split('-')[0],previous=data.exerciseLogs[key];
 const sets=Array.from({length:target.setCount},(_,i)=>{
   const recorded=draft.sets?.[i];
   if(recorded){
     if(!allowed.repCount && !recorded.done && recorded.edited===false && String(recorded.reps)===String(draft.targets?.repCount || '').split('-')[0])
       return {...recorded,reps:plannedReps};
     return recorded;
   }
   return {weight:previous?.exercise===x.name ? previous.sets?.[i]?.weight ?? '' : '',reps:plannedReps,done:false};
 });
 const restSeconds=Number(target.restSeconds);
 const sessionSelects=`<div class="session-presets">${presetField('setCount',presets.setCount,sets.length,!allowed.setCount)}
 ${timedExercise(x)?'':presetField('repCount',presets.repCount,sessionReps,!allowed.repCount)}${presetField('restSeconds',presets.restSeconds,restSeconds,!allowed.restSeconds)}</div>`;
 const oldFeedback=draft.feedback || data.feedback.find(f=>f.studentId===s.id && f.workoutId===w.id && f.exercise===x.name && f.date===today);
 save();
 let dialog=root.querySelector('.exercise-carousel');
 if (!dialog) {
   dialog=document.createElement('dialog');
   dialog.className='exercise-carousel student-session-frame';
   dialog.setAttribute('aria-label',w.name);
   root.append(dialog);
   dialog.showModal();
 }
 const previousTool=dialog.querySelector('.session-tools[open]')?.dataset.panel;
 const slides=w.exercises.map((base,i)=>{
   const exercise=studentExercise(s.id,w.id,base);
   const saved=session.drafts[JSON.stringify([i,base.name])];
   const current=sessionPrescription(exercise,saved,allowed);
   return exerciseSlide(current,i,i===index,exerciseMedia(exercise,i===index),session.finished?.[JSON.stringify([i,base.name])]);
 });
 dialog.innerHTML=`<header class="deck-header"><button class="icon-btn" data-back aria-label="Pausar e voltar ao aplicativo">${icon('chevron-left')}</button><strong>${esc(w.name)}</strong><button class="deck-finish" data-session-finish aria-label="Concluir treino" title="Concluir treino">${icon('check')}</button></header>
  <div class="exercise-track" role="region" aria-roledescription="carrossel" aria-label="Exercícios de ${esc(w.name)}">${slides.join('')}</div>
  <nav class="deck-pagination" aria-label="Navegar pelos exercícios"><button type="button" data-prev data-slide-to="${index-1}" ${index===0?'disabled':''} aria-label="Exercício anterior">${icon('chevron-left')}</button>
  <div class="slide-dots">${w.exercises.map((ex,i)=>`<button type="button" data-slide-to="${i}" ${i===index?'aria-current="step"':''} aria-label="Exercício ${i+1}: ${esc(ex.name)}"></button>`).join('')}</div>
  <span aria-live="polite">${index+1} / ${slides.length}</span><button type="button" data-slide-to="${index+1}" ${index===slides.length-1?'disabled':''} aria-label="Próximo exercício">${icon('chevron-right')}</button></nav>
  <dialog class="session-tools" aria-labelledby="session-tool-title"><div class="modal-head"><h2 id="session-tool-title"></h2><button class="icon-btn" data-close-tools aria-label="Fechar">${icon('x')}</button></div><div class="set-log-panel"><div class="set-log-heading"><div><strong>Suas séries</strong><span>Registre o que fez em cada série</span></div></div>${sessionSelects}<div class="set-log-labels"><span>Série</span><span>Carga (kg)</span><span>Reps. feitas</span><span>Feita</span></div><div class="set-log-rows">${sets.map((set,i)=>`<div class="set-log-row" data-edited="${set.edited?1:0}"><b>${i+1}</b><input aria-label="Carga da série ${i+1} em quilos" type="text" inputmode="decimal" autocomplete="off" data-set-weight value="${esc(set.weight??'')}" placeholder="kg" /><input aria-label="Repetições da série ${i+1}" type="text" inputmode="numeric" autocomplete="off" data-set-reps value="${esc(set.reps??'')}" placeholder="reps" /><input aria-label="Série ${i+1} concluída" type="checkbox" data-set-done ${set.done?'checked':''} /></div>`).join('')}</div><button type="button" class="primary-btn save-sets" data-save-sets>Salvar minhas séries</button><div class="set-save-note">Ajuste carga e repetições conforme o que conseguiu fazer em cada série.</div></div><div class="feedback-form"><div class="feedback-form-heading"><strong>Como foi esse exercício?</strong><span>Seu personal verá este retorno.</span></div><div class="field"><label>Como sentiu o peso?</label><select data-effort><option value="" ${!oldFeedback?.effort?'selected':''}>Selecione uma opção</option><option value="pesado" ${oldFeedback?.effort==='pesado'?'selected':''}>Muito pesado</option><option value="adequado" ${oldFeedback?.effort==='adequado'?'selected':''}>Adequado</option><option value="leve" ${oldFeedback?.effort==='leve'?'selected':''}>Muito leve</option></select></div><div class="feedback-checks"><label><input type="checkbox" data-pain ${oldFeedback?.pain?'checked':''}> Senti dor ou desconforto</label><label><input type="checkbox" data-unable ${oldFeedback?.unable?'checked':''}> Não consegui fazer / máquina indisponível</label></div><div class="field"><label>Observações</label><textarea data-feedback-note placeholder="Conte o que aconteceu, por exemplo onde sentiu dor ou o que impediu o exercício.">${esc(oldFeedback?.note||'')}</textarea></div><button type="button" class="primary-btn feedback-submit" data-send-feedback>${oldFeedback?'Atualizar feedback':'Enviar feedback ao personal'}</button></div></dialog>`;
 dialog.scrollTop=0;
 const media=dialog.querySelector('.video-container');
 if(x.videoId)localVideoUrl(x.videoId).then(url=>{const container=media;if(!container.isConnected)return;container.innerHTML=url?`<video src="${url}" controls playsinline style="width:100%;height:100%;object-fit:cover"></video>`:'<div class="video-placeholder">O vídeo enviado não está disponível neste navegador.</div>'}).catch(()=>{const container=media;if(container.isConnected)container.innerHTML='<div class="video-placeholder">Não foi possível carregar este vídeo.</div>'});
 const find=selector=>dialog.querySelector(selector);
 const toolsDialog=find('.session-tools');
 function openTool(panel){
   toolsDialog.dataset.panel=panel;
   find('#session-tool-title').textContent=panel==='sets'?'Registro de séries':'Feedback';
   find('.set-log-panel').hidden=panel!=='sets';
   find('.feedback-form').hidden=panel!=='feedback';
   toolsDialog.showModal();
 }
 dialog.querySelectorAll('[data-open-tools]').forEach(b=>b.onclick=()=>openTool(b.dataset.openTools));
 find('[data-close-tools]').onclick=()=>toolsDialog.close();
 toolsDialog.oncancel=event=>event.stopPropagation();
 if(previousTool)openTool(previousTool);
 const play=find('[data-youtube]');
 if(play)play.onclick=()=>{media.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${play.dataset.youtube}?autoplay=1" title="Demonstração de ${esc(x.name)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;};
 function normalizeLoad(value){
   const numeric=value.replace(',','.');return numeric && numeric!=='.'?String(Number(numeric)):'';
 }
 const saveSets=(notify=false)=>{
   // Keep previously logged extra sets when the personal locks a session already in progress.
   const extra=allowed.setCount?[]:(draft.sets || []).slice(sets.length);
   const lastRecorded=extra.findLastIndex(row=>row.done || row.edited || row.weight!=='' && row.weight!=null);
   draft.sets=[...dialog.querySelectorAll('.set-log-row')].map(row=>({
     edited:row.dataset.edited==='1',weight:normalizeLoad(row.querySelector('[data-set-weight]').value),
     reps:row.querySelector('[data-set-reps]').value,done:row.querySelector('[data-set-done]').checked
   })).concat(extra.slice(0,lastRecorded+1));
   const last=data.exerciseLogs[key];
   if(last && (last.sessionStartedAt!==session.startedAt || last.exercise!==x.name)){
     (data.exerciseLogArchive ||= []).push({...last,studentId:s.id,workoutId:w.id});
   }
   data.exerciseLogs[key]={studentId:s.id,workoutId:w.id,workoutName:w.name,sessionStartedAt:session.startedAt,exercise:x.name,date:today,repTarget:sessionReps,restSeconds,sets:draft.sets};
   save(); if(notify)toast('Séries registradas');
 };
 const readFeedback=()=>({effort:find('[data-effort]').value,pain:find('[data-pain]').checked,
   unable:find('[data-unable]').checked,note:find('[data-feedback-note]').value});
 function timer(){
   clearInterval(restTimerInterval);
   const tick=()=>{
     const seconds=Math.max(0,Math.ceil((session.restUntil-Date.now())/1000));
     find('[data-rest-timer]').innerHTML=seconds?`<b>${seconds}s</b>`:icon('check');
     find('[data-rest-timer]').setAttribute('aria-label',seconds?`Descanso · ${seconds} segundos`:'Descanso concluído');
     if(!seconds)clearInterval(restTimerInterval);
   };
   restTimerInterval=setInterval(tick,500);tick();
 }
 function beginRest(){session.restUntil=Date.now()+restSeconds*1000;save();timer();}
 if(session.restUntil>Date.now())timer();
 dialog.oninput=event=>{
   const target=event.target;
   if(target.matches('[data-set-weight],[data-set-reps]')){
     const decimal=target.hasAttribute('data-set-weight');
     const valid=decimal?/^\d*([.,]\d*)?$/.test(target.value):/^\d*$/.test(target.value);
     if(!valid){target.value=target.dataset.lastValue ?? target.defaultValue;return;}
     target.closest('.set-log-row').dataset.edited='1';target.dataset.lastValue=target.value;saveSets();
   } else if(target.closest('.feedback-form')) {draft.feedback=readFeedback();save();}
 };
 dialog.querySelectorAll('.session-presets select').forEach(field=>field.onchange=()=>{
   if(!allowed[field.name])return;
   const value=field.value,rows=draft.sets || sets;
   if(field.name==='setCount'){
     const count=Number(value);
     if(draft.sets && rows.slice(count).some(row=>row.edited || row.done || (row.edited===undefined && row.weight!=='' && row.weight!=null) || String(row.reps)!==plannedReps)){
       field.value=String(sets.length);toast('Há registros nas séries que seriam removidas.');return;
     }
     draft.sets=Array.from({length:count},(_,i)=>rows[i] || {weight:'',reps:plannedReps,done:false});
   }else{
     (draft.targets ||= {})[field.name]=value;
     if(field.name==='repCount')draft.sets=rows.map(row=>row.done || row.edited || String(row.reps)!==plannedReps?row:{...row,reps:value.split('-')[0]});
   }
   save();renderStudentExercise(s,w,index);
 });
 find('[data-save-sets]').onclick=()=>{saveSets(true);toolsDialog.close();};
 find('[data-rest-timer]').onclick=beginRest;
 dialog.querySelectorAll('[data-set-done]').forEach(check=>check.onchange=()=>{saveSets();if(check.checked)beginRest();});
 find('[data-send-feedback]').onclick=()=>{
   const feedback=readFeedback();
   if(!feedback.effort&&!feedback.pain&&!feedback.unable&&!feedback.note.trim()){toast('Preencha o feedback antes de enviar');return;}
   const existing=data.feedback.find(f=>f.studentId===s.id&&f.workoutId===w.id&&f.exercise===x.name&&f.date===today);
   const entry={id:existing?.id||'f'+Date.now(),studentId:s.id,workoutId:w.id,exercise:x.name,exerciseKey:baseExercise.name,date:today,...feedback,reviewed:false};
   if(existing)Object.assign(existing,entry);else data.feedback.unshift(entry);
   delete draft.feedback;save();toolsDialog.close();toast('Feedback enviado ao personal');
 };
 function pause(){clearInterval(restTimerInterval);dialog.close();render();}
 function finish(){
   if(!workouts[w.id])return;
   saveSets();delete workouts[w.id];recordWorkoutCompletion(s.id,w.id);
   (data.attendanceRecords[s.id] ||= {})[today]={workoutId:w.id,status:'attended',updatedAt:new Date().toISOString()};
   data.studentTab='Início';save();pause();toast('Treino concluído. Presença registrada!');
 }
 dialog.oncancel=event=>{event.preventDefault();pause();};
 dialog.onclick=event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)pause();}};
 find('[data-back]').onclick=pause;
 find('[data-session-finish]').onclick=finish;
 find('[data-next]').onclick=()=>{
   saveSets();(session.finished ||= {})[draftKey]=true;save();
   const order=w.exercises.map((_,i)=>(index+1+i)%w.exercises.length);
   const next=order.find(i=>!session.finished[JSON.stringify([i,w.exercises[i].name])]);
   if(next===undefined)finish();else renderStudentExercise(s,w,next);
 };
 bindExerciseDeck(dialog,index,next=>renderStudentExercise(s,w,next));
}
function studentProfile(s){const themeMode=studentThemeMode(s.id);return `<main class="student-page"><div class="student-page-heading"><h1>Meu perfil</h1><p>Suas informações e preferências.</p></div><div class="student-profile"><div class="student-card-head" style="padding-bottom:14px;border-bottom:1px solid #edf0eb"><div class="avatar ${s.color}" style="width:48px;height:48px">${esc(s.initials||initials(s.name))}</div><div class="student-details"><strong>${esc(s.name)}</strong><span>${esc(s.email)}</span></div></div><div class="profile-row"><span>Meu objetivo</span><strong>${esc(s.goal||'—')}</strong></div><div class="profile-row"><span>Modalidade</span><strong>${esc(s.modality||'Presencial')}</strong></div><div class="profile-row"><span>Faltas semanais</span><strong>${s.weeklyAbsenceLimit||1} permitida(s)</strong></div><div class="profile-row"><span>Personal</span><strong>${esc(data.brand.coach)}</strong></div><div class="profile-row"><span>Treino atual</span><strong>${esc(s.workout||'—')}</strong></div></div>${signedInAs===s.id && 'Notification' in window && 'serviceWorker' in navigator?`<section class="panel care-card"><h3>Avisos de vencimento</h3><p>Verificados quando você acessa o aplicativo.</p><button class="outline-btn" data-student-notices>${s.expiryNotices?'Desativar':'Ativar'} avisos neste aparelho</button></section>`:''}${intakeCard(s,true)}${hydrationCard(s)}<div class="student-theme-setting"><label for="student-theme-mode">Aparência do app</label><select id="student-theme-mode" data-student-theme-mode><option value="system" ${themeMode==='system'?'selected':''}>Automática · como no celular</option><option value="light" ${themeMode==='light'?'selected':''}>Claro</option><option value="dark" ${themeMode==='dark'?'selected':''}>Escuro</option></select><small>No modo automático, o app acompanha o tema configurado no aparelho.</small></div><div style="padding:0 16px"><button class="outline-btn" style="width:100%;color:#b8554f" data-action="sign-out">Sair da conta</button>${signedInAs==='coach'?`<button class="text-link" style="width:100%;margin-top:16px" data-action="exit-student">${icon('chevron-left','button-icon')} Voltar ao painel do personal</button>`:''}</div></main>`}
function studentProgress(s){const records=[...(data.tracking[s.id]||[])].sort((a,b)=>a.date.localeCompare(b.date)),latest=records.at(-1),metrics=[['weight','Peso','kg'],['leanMass','Massa magra','kg'],['fatPct','Gordura','%']];return `<main class="student-page"><div class="student-page-heading"><h1>Sua evolução</h1><p>Acompanhe suas medidas e composição corporal.</p></div>${latest?`<section class="student-stat-grid"><div class="student-stat"><span>Peso atual</span><strong>${Number(latest.weight).toFixed(1)} <small>kg</small></strong><em>${trackingDelta(records,'weight','kg')} no período</em></div><div class="student-stat"><span>IMC estimado</span><strong>${bmiLabel(latest)}</strong><em>Com base na sua altura</em></div><div class="student-stat"><span>Massa magra</span><strong>${latest.leanMass?Number(latest.leanMass).toFixed(1)+' kg':'—'}</strong><em>Último registro</em></div><div class="student-stat"><span>Gordura corporal</span><strong>${latest.fatPct?Number(latest.fatPct).toFixed(1)+'%':'—'}</strong><em>Último registro</em></div></section><section class="student-track-panel"><div class="student-section-head"><div><h3>Seu histórico</h3><span class="track-updated">Atualizado em ${formatDate(latest.date)} · ${records.length} registros</span></div></div><div class="metric-switcher student-metric-switcher">${metrics.map(([key,label])=>`<button class="${data.trackingMetric===key?'selected':''}" data-metric="${key}">${label}</button>`).join('')}</div>${chartSvg(records,data.trackingMetric)}</section><section class="student-section"><div class="student-section-head"><h3>Últimas medidas</h3><span class="track-updated">em centímetros</span></div><div class="student-measure-grid">${[['Cintura',latest.waist],['Quadril',latest.hip],['Peito',latest.chest],['Braço',latest.arm],['Coxa',latest.thigh]].map(([label,value])=>`<div><span>${label}</span><strong>${value?Number(value).toFixed(1)+' cm':'—'}</strong></div>`).join('')}</div></section><p class="student-track-note">Seus dados são registrados pelo personal e compartilhados para você acompanhar seu progresso.</p>`:`<div class="student-empty-track"><span>${icon('chart-no-axes-combined','empty-state-icon')}</span><strong>Sua evolução começa aqui</strong><p>Quando seu personal registrar peso e medidas, você poderá acompanhar as mudanças por aqui.</p></div>`}</main>`}
function renderLogin() {
 const coach = loginRole === 'coach';
 const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
 document.title = (coach ? 'Entrar como personal' : 'Entrar como aluno') + ' — Alpe';
 document.body.classList.toggle('theme-dark', dark);
 applyBrandTokens();
 root.innerHTML = `<main class="login-screen"><section class="login-card" aria-labelledby="login-heading">
   <div class="brand">${brandMark(dark ? 'dark' : 'light', coach ? defaultBrand : data.brand)}</div>
   <div class="login-roles" role="group" aria-label="Tipo de acesso">
     <button type="button" data-role="coach" aria-pressed="${coach}">Personal</button>
     <button type="button" data-role="student" aria-pressed="${!coach}">Aluno</button>
   </div>
   <h1 id="login-heading">${coach ? 'Acesso do personal' : 'Acesso do aluno'}</h1>
   <p>${coach ? 'Acompanhe seus alunos e organize os treinos.' : 'Veja seu treino, suas indicações e sua evolução.'}</p>
   <form id="login-form">
     <div class="field"><label for="login-email">E-mail</label><input id="login-email" name="email" type="email" autocomplete="username" required></div>
     <div class="field"><label for="login-password">Senha</label><input id="login-password" name="password" type="password" autocomplete="current-password" required></div>
     <div class="login-error" role="alert"></div>
     <button class="primary-btn" type="submit">Entrar</button>
   </form>
   <button type="button" class="outline-btn demo-login">Usar conta de demonstração</button>
 </section></main>`;
 root.querySelectorAll('[data-role]').forEach(button => button.onclick = () => {
   loginRole = button.dataset.role;
   renderLogin();
   root.querySelector('[aria-pressed="true"]').focus();
 });
 const form = root.querySelector('#login-form');
 const error = form.querySelector('.login-error');
 form.oninput = () => { error.textContent = ''; };
 const demoStudent = studentBy('s1');
 const exampleButton = root.querySelector('.demo-login');
 exampleButton.hidden = !coach && demoStudent?.email !== 'mariana@example.com';
 exampleButton.onclick = () => {
   form.elements.email.value = coach ? coachDemoEmail : 'mariana@example.com';
   form.elements.password.value = '123456';
   form.requestSubmit();
 };
 form.onsubmit = event => {
   event.preventDefault();
   const email = form.elements.email.value.trim().toLowerCase();
   const password = form.elements.password.value;
   const student = coach ? null : data.students.find(person => person.email.toLowerCase() === email && person.password === password);
   if (coach ? email !== coachDemoEmail || password !== '123456' : !student) {
     error.textContent = 'Confira o e-mail, a senha e o tipo de acesso.';
     return;
   }
   signedInAs = coach ? 'coach' : student.id;
   sessionStorage.setItem(sessionKey, signedInAs);
   data.studentMode = !coach;
   data.studentId = coach ? (studentBy('s1') || data.students[0])?.id : student.id;
   data.page = 'Visão geral';
   data.studentTab = 'Início';
   save();
   root.innerHTML = `<main class="login-screen"><div class="login-splash" role="status">${brandMark(document.body.classList.contains('theme-dark') || primaryTextColor(data.brand.secondary)==='#ffffff'?'dark':'light')}<span>Carregando seu painel…</span></div></main>`;
   window.setTimeout(render,550);
 };
}

function signOut() {
 loginRole = signedInAs === 'coach' ? 'coach' : 'student';
 signedInAs = null;
 sessionStorage.removeItem(sessionKey);
 clearInterval(restTimerInterval);
 data.studentMode = false;
 data.page = 'Visão geral';
 data.studentTab = 'Início';
 save();
 render();
}
function exitStudent() {
 if (signedInAs !== 'coach') return signOut();
 data.studentMode=false; data.page='Visão geral'; save(); render();
}
root.addEventListener('click',event=>{const metric=event.target.closest('[data-metric]');if(metric&&data.studentMode){data.trackingMetric=metric.dataset.metric;save();render()}});
const colorSchemeQuery=window.matchMedia?.('(prefers-color-scheme: dark)');
colorSchemeQuery?.addEventListener?.('change',()=>{if(!signedInAs || (data.studentMode && studentThemeMode()==='system')) render()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js?v=71').catch(()=>{});
render();
