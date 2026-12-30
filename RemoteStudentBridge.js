"use strict";
const LC36Bridge=(()=>{
 const endpoint=x=>typeof x==="string"&&/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{20,300}\/exec$/.test(x);
 const route=x=>x;
 const final=(url,start)=>{const x=new URL(url);return url===start||x.origin==="https://script.googleusercontent.com"&&x.pathname==="/macros/echo"&&!x.username&&!x.password&&!x.hash;};
 async function student(raw,ep){
  const q=JSON.parse(raw);if(!endpoint(ep)||!["enroll","pair_status","student_read","submit"].includes(q.action))throw Error("學生入口或操作無效；未送出");
  const target=route(ep),ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),8000);
  try{
   const r=await fetch(target,{method:"POST",mode:"cors",credentials:"omit",redirect:"follow",cache:"no-store",referrerPolicy:"no-referrer",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:raw,signal:ctl.signal});
   if(!r.ok||r.type==="opaque"||!final(r.url,target)||!/^application\/json(?:;\s*charset=utf-8)?$/i.test(r.headers.get("Content-Type")||""))throw Error("回覆來源不符");
   const reader=r.body.getReader();let chunks=[],n=0;for(;;){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>2000000){await reader.cancel();throw Error("回覆過大");}chunks.push(value);}
   let bytes=new Uint8Array(n),i=0;for(const c of chunks){bytes.set(c,i);i+=c.byteLength;}return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
  }catch(_){throw Error("未取得可信收件回覆；原待件保留，請重新讀取");}finally{clearTimeout(timer);}
 }
 return Object.freeze({student});
})();
