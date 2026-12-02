// Shared by the page and service worker. The random key belongs to this installation.
async function waterInstallationKey(create=false){
  const db=await new Promise((resolve,reject)=>{
    const request=indexedDB.open('alpe-water-reminder',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('installation');
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
  try{
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('installation',create?'readwrite':'readonly'),store=tx.objectStore('installation');
      const read=store.get('key');let key;
      read.onsuccess=()=>{
        key=read.result;
        if(!key && create){
          key=Array.from(crypto.getRandomValues(new Uint8Array(32)),byte=>byte.toString(16).padStart(2,'0')).join('');
          store.put(key,'key');
        }
      };
      tx.oncomplete=()=>resolve(key);tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error);
    });
  }finally{db.close();}
}

async function waterRequest(base,{method='GET',key,body,publicKey=false}={}){
  const headers={Accept:'application/json'};
  if(key)headers.Authorization='Bearer '+key;
  if(body)headers['Content-Type']='application/json';
  const response=await fetch(new URL('api/water-reminder'+(publicKey?'/key':''),base),{
    method,headers,body:body?JSON.stringify(body):undefined,cache:'no-store'
  });
  if(!response.ok || !response.headers.get('Content-Type')?.includes('application/json'))throw new Error('reminder-service-unavailable');
  return response.json();
}

function waterApplicationKey(encoded){
  return Uint8Array.from(atob(encoded.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
}
