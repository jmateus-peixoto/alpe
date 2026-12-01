function financeSummary(entries) {
  const unpaid=entries.filter(entry=>entry.status!=='paid');
  const paid=entries.filter(entry=>entry.status==='paid');
  const total=items=>items.reduce((sum,entry)=>sum+entry.amount,0);
  return {unpaidCount:unpaid.length,paidTotal:total(paid),pendingTotal:total(unpaid)};
}

function dashboardFinanceCard() {
  const month=localDateKey().slice(0,7);
  const summary=financeSummary(financeEntries(month));
  const label=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric'}).format(new Date());
  return `<section class="panel care-card dashboard-finance"><div class="panel-header"><h2>Financeiro · ${esc(label)}</h2>
    <button class="text-link" data-open-current-finance>Ver financeiro</button></div>
    <dl><div><dt>Alunos com pagamento em aberto</dt><dd>${summary.unpaidCount}</dd></div>
    <div><dt>Recebido no mês</dt><dd>${money(summary.paidTotal)}</dd></div><div><dt>Falta receber</dt><dd>${money(summary.pendingTotal)}</dd></div></dl></section>`;
}

function paymentReceipt(key,file) {
  return browserDocument('alpe-demo-receipts','receipts',key,file);
}

async function browserDocument(database,collection,key,file) {
  const db=await new Promise((resolve,reject)=>{
    const request=indexedDB.open(database,1);
    request.onupgradeneeded=()=>request.result.createObjectStore(collection);
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>resolve(request.result);
  });
  try {
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction(collection,file?'readwrite':'readonly'),store=tx.objectStore(collection);
      const request=file?store.put(file,key):store.get(key);
      tx.oncomplete=()=>resolve(file || request.result);
      tx.onabort=()=>reject(tx.error);
      tx.onerror=()=>reject(tx.error);
    });
  } finally {db.close();}
}

function wireReceipt(entry) {
  const form=document.querySelector('.finance-receipt');
  const input=form.querySelector('input'), download=form.querySelector('[data-download-receipt]');
  const saveButton=form.querySelector('[data-save-receipt]'), receive=document.querySelector('[data-finance-receive]');
  let stored,revision=0;
  function show(file){
    if(!form.isConnected)return;
    stored=file;
    download.hidden=!file;
    download.textContent=file?'Baixar '+file.name:'';
  }
  paymentReceipt(entry.key).then(file=>{if(!revision)show(file);}).catch(()=>{});
  download.onclick=()=>{
    if(!stored)return;
    const url=URL.createObjectURL(stored),link=document.createElement('a');
    link.href=url;link.download=stored.name;link.click();setTimeout(()=>URL.revokeObjectURL(url),60000);
  };
  input.onchange=()=>{if(saveButton)saveButton.disabled=!input.files.length;};
  async function submit(markPaid) {
    if(receive.disabled)return;
    const file=input.files[0];
    if(file&&!/^(image\/(png|jpeg|webp|heic|heif)|application\/pdf)$/i.test(file.type) && !(file.type==='' && /\.(pdf|png|jpe?g|webp|heic|heif)$/i.test(file.name))){
      toast('Escolha um comprovante em PDF ou imagem.');return;
    }
    receive.disabled=true;input.disabled=true;if(saveButton)saveButton.disabled=true;
    try{
      if(file){revision++;show(await paymentReceipt(entry.key,file));}
      if(markPaid){closeModal();toggleFinancePayment(entry.student.id,entry.month);}
      else{input.value='';toast('Comprovante salvo');}
    }catch{toast('Não foi possível salvar. Tente novamente.');}
    finally{receive.disabled=false;input.disabled=false;if(saveButton)saveButton.disabled=!input.files.length;}
  }
  if(saveButton)saveButton.onclick=()=>submit(false);
  receive.onclick=()=>{
    if(entry.status==='paid'){closeModal();toggleFinancePayment(entry.student.id,entry.month);}
    else submit(true);
  };
}
