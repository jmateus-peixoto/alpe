// The first visit anchors sample dates. Saved demos keep the same timeline on reload.
const demoStorageKey = 'alpe-demo-data-v1';
let storedDemo;
try { storedDemo = JSON.parse(localStorage.getItem(demoStorageKey)); } catch { storedDemo = null; }
const demoAnchor = storedDemo?.demoStart ? new Date(storedDemo.demoStart + 'T12:00:00') : new Date();
function demoDate(offset) {
  const date = new Date(demoAnchor);
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}

const demoCoachBrand={
  name:'Jeffeter Rodrigues',coach:'Jeffeter Rodrigues',color:'#23B8C2',secondary:'#FFFFFF',textOnPrimary:'auto',
  logo:'Assets/Jeffeter-Rodrigues-Claro.svg',logoDark:'Assets/Jeffeter-Rodrigues.png',symbol:'favicon.svg?v=70'
};

const seed={students:[
 {id:'s1',name:'Mariana Costa',email:'mariana@example.com',password:'123456',goal:'Hipertrofia',status:'Ativo',initials:'MC',color:'lime',workout:'Treino A · Inferiores'},
 {id:'s2',name:'Pedro Henrique',email:'pedro@example.com',password:'123456',goal:'Condicionamento',status:'Ativo',initials:'PH',color:'blue',workout:'Treino B · Superior'},
 {id:'s3',name:'Beatriz Alves',email:'bia@example.com',password:'123456',goal:'Emagrecimento',status:'Ativo',initials:'BA',color:'purple',workout:'Treino A · Inferiores'},
 {id:'s4',name:'Lucas Martins',email:'lucas@example.com',password:'123456',goal:'Hipertrofia',status:'Inativo',initials:'LM',color:'blue',workout:'Treino C · Full body'}],
 workouts:[
 {id:'w1',name:'Treino A · Inferiores',focus:'Força e hipertrofia',duration:55,level:'Intermediário',students:['s1','s3'],exercises:[{name:'Agachamento livre',sets:'4 × 10',rest:'90s',video:'https://www.youtube.com/watch?v=ultWZbUMPL8'},{name:'Leg press 45°',sets:'3 × 12',rest:'60s',video:''},{name:'Cadeira extensora',sets:'3 × 12',rest:'60s',video:''},{name:'Mesa flexora',sets:'3 × 12',rest:'60s',video:''}]},
 {id:'w2',name:'Treino B · Superior',focus:'Peito, costas e braços',duration:50,level:'Intermediário',students:['s2'],exercises:[{name:'Supino reto com halteres',sets:'4 × 10',rest:'90s',video:''},{name:'Remada curvada',sets:'3 × 12',rest:'60s',video:''},{name:'Desenvolvimento de ombros',sets:'3 × 10',rest:'60s',video:''}]},
 {id:'w3',name:'Treino C · Full body',focus:'Condicionamento geral',duration:45,level:'Iniciante',students:['s4'],exercises:[{name:'Agachamento goblet',sets:'3 × 12',rest:'60s',video:''},{name:'Flexão inclinada',sets:'3 × 10',rest:'60s',video:''},{name:'Prancha',sets:'3 × 30s',rest:'45s',video:''}]}
],tracking:{s1:[{id:'m1',date:demoDate(-60),frequency:'Mensal',weight:68.4,height:1.65,leanMass:45.1,fatPct:29.8,waist:78,hip:101,chest:91,arm:29,thigh:57},{id:'m2',date:demoDate(-30),frequency:'Mensal',weight:67.6,height:1.65,leanMass:45.3,fatPct:28.9,waist:76.5,hip:100,chest:91,arm:29.5,thigh:56.5},{id:'m3',date:demoDate(0),frequency:'Mensal',weight:66.9,height:1.65,leanMass:45.6,fatPct:27.8,waist:75,hip:99,chest:90,arm:30,thigh:56}],s2:[{id:'m4',date:demoDate(-7),frequency:'Semanal',weight:82.3,height:1.78,leanMass:62.8,fatPct:23.7,waist:91,hip:99,chest:103,arm:34,thigh:59},{id:'m5',date:demoDate(0),frequency:'Semanal',weight:81.8,height:1.78,leanMass:63.1,fatPct:22.9,waist:90,hip:99,chest:103,arm:34.2,thigh:58.8}],s3:[{id:'m6',date:demoDate(0),frequency:'Mensal',weight:72.1,height:1.63,leanMass:43.2,fatPct:36.4,waist:84,hip:106,chest:94,arm:31,thigh:62}],s4:[]},feedback:[{id:'f1',studentId:'s1',workoutId:'w1',exercise:'Agachamento livre',date:demoDate(-1),effort:'adequado',pain:false,unable:false,note:'Consegui manter a postura em todas as séries.',reviewed:false},{id:'f2',studentId:'s2',workoutId:'w2',exercise:'Supino reto com halteres',date:demoDate(-2),effort:'pesado',pain:true,unable:false,note:'Senti desconforto no ombro esquerdo na última série.',reviewed:false},{id:'f3',studentId:'s1',workoutId:'w1',exercise:'Agachamento livre',date:demoDate(0),effort:'pesado',pain:false,unable:true,note:'A última série ficou pesada; reduzi a carga para manter a execução.',reviewed:false}],exerciseLogs:{'s1|w1|0':{studentId:'s1',workoutId:'w1',exercise:'Agachamento livre',date:demoDate(0),sets:[{weight:40,reps:10,done:true},{weight:42.5,reps:10,done:true},{weight:42.5,reps:8,done:true},{weight:40,reps:8,done:true}]}},attendanceRecords:{s1:{[demoDate(0)]:{workoutId:'w1',status:'attended'}},s2:{[demoDate(-1)]:{workoutId:'w2',status:'attended'}}},brand:{...demoCoachBrand,attendanceMode:'Ambos'},theme:'light',page:'Visão geral',studentTab:'Início',studentId:'s1',exerciseIndex:0,selectedTrackingStudent:'s1',trackingMetric:'weight',demoStart:demoDate(0)};

const assessmentStudentId = 's5';
seed.students.push({id:assessmentStudentId,name:'Clara Duarte',email:'clara@example.com',password:'123456',
  goal:'Melhorar o condicionamento',status:'Ativo',initials:'CD',color:'purple',workout:seed.workouts[2].name,
  modality:'Online',onlineMonthlyRate:280,paymentDay:demoAnchor.getDate()});

const importedAssessments = {
  bioimpedance:{id:'demo-bio',date:demoDate(-45),frequency:'Mensal',source:'Bioimpedância demonstrativa',
    height:1.69,weight:66.2,leanMass:48.6,fatPct:26.6,fatMass:17.6,bodyWater:34.8},
  nutrition:{id:'demo-nutri',date:demoDate(-15),frequency:'Mensal',source:'Avaliação nutricional demonstrativa',
    height:1.69,weight:65.8,leanMass:49.1,fatPct:25.4,fatMass:16.7,waist:74,hip:96,arm:28,thigh:54}
};
seed.tracking[assessmentStudentId] = Object.values(importedAssessments).map(record => ({...record}));
seed.indications = [
  {id:'i1',category:'Suplementos',title:'Leitura de rótulos',note:'Leve o rótulo de um produto para conversar com sua nutricionista na próxima consulta.',audience:'*'},
  {id:'i2',category:'Nutricionistas',title:'Espaço Ipê Nutrição',note:'Clínica fictícia para o exemplo de acompanhamento da Mariana.',audience:'s1'},
  {id:'i3',category:'Equipamentos',title:'Kit de faixas elásticas',note:'Material usado nos treinos em casa.',audience:'*'},
  {id:'i4',category:'Materiais de apoio',title:'Diário de treino',note:'Anote as cargas e como você se sentiu ao terminar cada treino.',audience:'*'}
];

const demoWeekdays = ['sun','mon','tue','wed','thu','fri','sat'];
seed.studentSchedule = {};
function scheduleDemoStudent(studentId, sessions) {
  const plan = Object.fromEntries(demoWeekdays.map(day => [day,'rest']));
  for (const [offset, workoutId] of sessions) {
    plan[demoWeekdays[(demoAnchor.getDay()+offset+7)%7]] = workoutId;
    const workout = seed.workouts.find(item => item.id === workoutId);
    if (!workout.students.includes(studentId)) workout.students.push(studentId);
  }
  seed.studentSchedule[studentId] = plan;
}
scheduleDemoStudent('s1', [[0,'w1'],[2,'w2'],[4,'w3']]);
scheduleDemoStudent('s2', [[-1,'w2'],[2,'w3']]);
scheduleDemoStudent('s3', [[1,'w1'],[4,'w3']]);
scheduleDemoStudent('s5', [[0,'w3'],[3,'w2']]);
const demoMonth = seed.demoStart.slice(0,7);
seed.financePayments = {['s2|'+demoMonth]:{studentId:'s2',month:demoMonth,amount:390,status:'paid',paidAt:seed.demoStart}};

// One unassigned library routine and two renewal scenarios for presentations.
Object.assign(seed.workouts[0], {expiryMode:'date',expiryDate:demoDate(5)});
Object.assign(seed.workouts[1], {expiryMode:'sessions',maxSessions:2});
seed.workouts.push({id:'w4',name:'Treino D · Mobilidade',focus:'Mobilidade e controle',duration:25,level:'Iniciante',
 students:[],allowExtraSets:false,exercises:[{name:'Mobilidade de quadril',sets:'2 × 8',rest:'30s'},{name:'Rotação torácica',sets:'2 × 8',rest:'30s'}]});
