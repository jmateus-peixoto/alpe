// Publish only the static PWA, excluding server code, configuration and local state.
import { cp, mkdir, readdir } from 'node:fs/promises';
const root=new URL('../',import.meta.url),out=new URL('dist/',root);
await mkdir(out,{recursive:true});
for(const name of await readdir(root)){
  if(name==='Assets' || /\.(html|css|js|svg|webmanifest)$/.test(name)){
    await cp(new URL(name,root),new URL(name,out),{recursive:true,filter:path=>!path.split('/').at(-1).startsWith('.')});
  }
}
