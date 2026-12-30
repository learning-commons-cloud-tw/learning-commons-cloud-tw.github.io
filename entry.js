"use strict";
(()=>{
 const $=id=>document.getElementById(id),say=x=>{$("notice").textContent=x;},role=document.body.dataset.role,KEY="lc50.owner.route.v1";
 const ownerURL=u=>typeof u==="string"&&/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{20,300}\/exec$/.test(u);
 // Fixed compiled cloud URL, not supplied by public URL, a card, query, or fragment.
 const studentURL=u=>{
  if(typeof u!=="string")return false;
  try{const x=new URL(u);return x.protocol==="https:"&&x.origin!==location.origin&&x.hostname.endsWith(".github.io")&&x.port===""&&x.pathname==="/student.html"&&!x.search&&!x.hash&&!x.username&&!x.password&&x.href===u;}catch(_){return false;}
 };
 if(location.search||location.hash){document.querySelectorAll("button,a,input,textarea").forEach(e=>{if("disabled" in e)e.disabled=true;else e.removeAttribute("href")});say("不接受網址附加資料。請重新開啟不含查詢或片段的固定入口。");return;}
 if(role==="student"){
  let target=typeof LC50_ROUTE!=="undefined"?LC50_ROUTE.cloudStudent:null;
  if(studentURL(target)){$("cloud").disabled=false;say("此入口僅提供導向，依私人練習頁確認裝置狀態。");$("cloud").addEventListener("click",()=>{if(studentURL(target))location.assign(target);})}
  return;
 }
 let selected=null,fromCard=false;
 function clearPreview(){selected=null;fromCard=false;$("open").disabled=true;$("preview-value").hidden=true;$("remember-label").hidden=true;$("remember").checked=false}
 function route(u,card=null){if(!ownerURL(u))return false;selected=u;fromCard=!!card;$("preview-value").textContent=card?"請在 Google 工作台核對家庭："+card.label+" · "+card.family.slice(0,8)+"；此處僅核對格式。網址："+u:"記住的 Google 工作台網址（未驗證身分）："+u;$("preview-value").hidden=false;$("remember-label").hidden=!card;$("open").disabled=false;return true;}
 function refreshSaved(){let u;try{u=localStorage.getItem(KEY)}catch(_){say("無法讀取本機記錄，可重新核對連線卡。");return}
  if(ownerURL(u)){$("saved").textContent="此裝置記住了一個工作台網址，不代表已登入或授權。";$("saved").hidden=false;$("forget").hidden=false;route(u);}
  else{$("saved").hidden=true;$("forget").hidden=true;if(u!==null)say("記住的工作台網址格式不符，請重新核對連線卡。");}
 }
 refreshSaved();
 $("card").addEventListener("input",()=>{clearPreview();say("尚未核對新的連線卡。")});
 $("preview").addEventListener("click",()=>{clearPreview();try{const c=LCOnboarding.card($("card").value.trim());if(!route(c.owner_url,c))throw Error("格式");$("card").value="";say("格式已核對，尚未連線；開啟後請確認私人工作台家庭及身分。");}catch(_){say("連線卡無效。請勿貼上學生邀請、密碼或其他資料。") }});
 $("open").addEventListener("click",()=>{if(!selected||!ownerURL(selected)){clearPreview();say("尚未核對工作台網址。");return}const u=selected;if(fromCard&&$("remember").checked){try{localStorage.setItem(KEY,u);}catch(_){say("本機無法記住網址，本次仍可前往。")}}$("card").value="";location.assign(u);});
 $("forget").addEventListener("click",()=>{try{localStorage.removeItem(KEY)}catch(_){say("無法移除本機記錄，請檢查瀏覽器設定。");return}clearPreview();$("saved").hidden=true;$("forget").hidden=true;say("僅移除記住的工作台網址，未刪除任何試用或學習資料。");});
 window.addEventListener("pagehide",()=>{$("card").value=""});
})();
