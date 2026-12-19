/* Tiny Steps assessment back office (#admin): edit questions, answer points, weights and the
   0–100% cut points for each child test, then export/import Excel or publish assess-data.js.
   Edits are saved as a draft on this device (localStorage 'tsk-assess-draft'). Parents only see
   changes after "Publish" downloads assess-data.js and it is uploaded to the Tinysteptest repo.
   The sign-in check is the same light client-side gate as the main back office, not real security. */
(function(){
const HUB='https://natchanontitle-cloud.github.io/Tinystepkids-krulukpad/';
const XLSX_URL='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(th,en)=>lang==='th'?th:en;
function authed(){ try{ if(sessionStorage.getItem('tsk-admin')==='1') return true; const k=JSON.parse(localStorage.getItem('tsk-keep')||'{}'); if(k&&k.a){ sessionStorage.setItem('tsk-admin','1'); return true; } }catch(e){} return false; }
const NAMES={adhd:'ADHD',autism:'Autism',cogfunction:'EF',sdq:'SDQ',devmilestone:T('พัฒนาการ','Development')};
function keyName(k){ const [t,v,b]=k.split('.'); if(t==='devmilestone'){ if(v==='tsk') return NAMES.devmilestone+' · '+T('ตามวัย','age level')+' '+TL(TSK_AGE[+b].l); return NAMES.devmilestone+' · '+v.toUpperCase()+' '+['0–1','1–3','3–5'][+b]+T(' ปี',' yrs'); }
  return NAMES[t]+' · '+({full:T('ฉบับเต็ม','full'),short:T('ฉบับย่อ','short'),mchat:'M-CHAT-R',aq10:'AQ-10',muef:'MU.EF',brief2:'BRIEF-2'}[v]||v); }
function domLabels(k){ const [t,v]=k.split('.'); const D=DOMAIN_LABELS[lang]; if(t==='autism') return [T('รวม','All')]; if(t==='devmilestone') return D.devmilestone[v]; return D[t]; }
function draft(){ return assessDraft() || {v:1, tests:{}}; }
function saveDraft(d){ try{ localStorage.setItem('tsk-assess-draft', JSON.stringify(d)); }catch(e){ alert(T('บันทึกไม่ได้ (พื้นที่ในเครื่องเต็ม?)','Could not save (storage full?)')); } }
function getCfg(k){ const d=draft(); const o=(d.tests&&d.tests[k]) || (window.TSK_ASSESS&&TSK_ASSESS.tests&&TSK_ASSESS.tests[k]); const def=assessDefault(k);
  const c=JSON.parse(JSON.stringify(o?Object.assign({},def,o,{items:(o.items&&o.items.length)?o.items:def.items}):def)); delete c.label; delete c.dir; return c; }
let st={key:'devmilestone.tsk.0', cfg:null, dirty:false};
function el(){ let w=document.getElementById('tskAdm'); if(!w){ w=document.createElement('div'); w.id='tskAdm';
  w.style.cssText='position:fixed;inset:0;z-index:9999;background:#F6FAFC;overflow:auto;font:14px/1.5 system-ui,sans-serif;color:#1F3A52;'; document.body.appendChild(w);} return w; }
function close(){ const w=document.getElementById('tskAdm'); if(w) w.remove(); if(/^#admin/.test(location.hash)) history.replaceState(null,'',location.pathname+location.search); }
function open(){ if(!authed()) return gate(); if(!st.cfg) st.cfg=getCfg(st.key); draw(); }
function gate(){ const w=el(); w.innerHTML=`<div style="max-width:460px;margin:60px auto;background:#fff;border-radius:18px;padding:24px;border:1px solid #e3eef3">
  <h2 style="margin:0 0 8px">${T('หลังบ้าน: ตั้งค่าแบบประเมิน','Back office: assessment settings')}</h2>
  <p>${T('เข้าสู่ระบบหลังบ้านที่เว็บหลักก่อน (ติ๊ก “จำฉันไว้” เพื่อใช้หน้านี้ได้ในเครื่องเดียวกัน) แล้วกลับมาที่ลิงก์นี้อีกครั้ง','Sign in to the back office on the main site first (tick “Remember me” so this page knows you on the same device), then come back to this link.')}</p>
  <p><a class="cta-primary" style="display:inline-block;text-decoration:none" href="${HUB}#admin">${T('ไปหน้าเข้าสู่ระบบหลังบ้าน','Go to back-office sign-in')}</a></p>
  <button class="cta-secondary" id="admX">${T('ปิด','Close')}</button></div>`; w.querySelector('#admX').onclick=close; }
function weightsInfo(c){ const W=c.items.reduce((a,i)=>a+(+i.w||0),0)||1; return {W, share:i=>((+i.w||0)/W*100)}; }
function draw(){
  const w=el(), c=st.cfg, keys=assessAllKeys(), dl=domLabels(st.key), wi=weightsInfo(c), dev=st.key.startsWith('devmilestone'), nOpt=dev?3:4;
  const lv=(dev?ASSESS_LEVELS.dev:ASSESS_LEVELS.concern).map(TL);
  const pub=!!(window.TSK_ASSESS&&TSK_ASSESS.tests&&TSK_ASSESS.tests[st.key]), dr=!!(draft().tests[st.key]);
  w.innerHTML=`<div style="max-width:1100px;margin:0 auto;padding:16px;">
   <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
    <h2 style="margin:0;flex:1;min-width:220px">⚙️ ${T('ตั้งค่าแบบประเมิน','Assessment settings')}</h2>
    <button class="cta-secondary" style="width:auto;margin:0" id="aXls">⬇️ ${T('Export Excel (ทุกแบบ)','Export Excel (all)')}</button>
    <label class="cta-secondary" style="width:auto;margin:0;cursor:pointer">⬆️ ${T('Import Excel','Import Excel')}<input type="file" id="aImp" accept=".xlsx,.xls,.csv" hidden></label>
    <button class="cta-primary" style="width:auto;margin:0" id="aPub">🚀 ${T('ส่งขึ้นเว็บ','Publish')}</button>
    <button class="cta-secondary" style="width:auto;margin:0" id="aX">✕</button>
   </div>
   <div style="background:#fff;border:1px solid #e3eef3;border-radius:14px;padding:14px;margin-bottom:12px;display:grid;gap:10px;">
    <label>${T('แบบประเมิน / ชุดคำถาม','Test / question set')}<br><select id="aKey" style="font:inherit;padding:6px;border-radius:8px;max-width:100%">${keys.map(k=>`<option value="${k}"${k===st.key?' selected':''}>${esc(keyName(k))}${draft().tests[k]?' ✎':''}</option>`).join('')}</select></label>
    <div style="font-size:12.5px;color:#6B7B85">${T('สถานะ','Status')}: ${dr?T('มีร่างในเครื่องนี้','draft on this device'):pub?T('ใช้ฉบับที่ส่งขึ้นเว็บแล้ว','published version'):T('ค่าเริ่มต้นในระบบ','built-in default')}${st.dirty?' · <b style="color:#c0392b">'+T('ยังไม่ได้บันทึก','unsaved')+'</b>':''}</div>
    <div style="display:flex;gap:16px;flex-wrap:wrap">
     <label>${T('คะแนนของแต่ละคำตอบ','Points per answer')} (${nOpt} ${T('ตัวเลือก','options')})<br><input id="aPts" value="${esc(c.pts.join(', '))}" style="font:inherit;padding:6px;border-radius:8px;width:140px"></label>
     <label>${T('เส้นแบ่งที่ 1 (%)','Cut 1 (%)')}<br><input id="aC0" type="number" min="0" max="100" value="${c.cut[0]}" style="font:inherit;padding:6px;border-radius:8px;width:90px"></label>
     <label>${T('เส้นแบ่งที่ 2 (%)','Cut 2 (%)')}<br><input id="aC1" type="number" min="0" max="100" value="${c.cut[1]}" style="font:inherit;padding:6px;border-radius:8px;width:90px"></label>
    </div>
    <div style="font-size:13px;background:#EAF6F5;border-radius:10px;padding:8px 12px">
     ${T('คะแนนรวม = ผลรวมของ (คะแนนคำตอบ × น้ำหนัก) ÷ คะแนนเต็ม × 100%','Total = sum of (answer points × weight) ÷ maximum × 100%')}<br>
     ${dev?`0–${c.cut[0]-1}% = ${lv[0]} · ${c.cut[0]}–${c.cut[1]-1}% = ${lv[1]} · ${c.cut[1]}–100% = ${lv[2]}`:`0–${c.cut[0]-1}% = ${lv[0]} · ${c.cut[0]}–${c.cut[1]-1}% = ${lv[1]} · ${c.cut[1]}–100% = ${lv[2]}`}
     ${gNormKeyFor(st.key)?'<br>⚖️ '+T('ถ้าผู้ปกครองระบุเพศ เส้นแบ่งจะขยับ +3% (ชาย) หรือ −3% (หญิง) อัตโนมัติ','If a gender is given, cut-offs move +3% (boys) or −3% (girls) automatically'):''}
    </div>
   </div>
   <div style="background:#fff;border:1px solid #e3eef3;border-radius:14px;padding:10px;overflow:auto">
    <table style="width:100%;border-collapse:collapse;font-size:13px">
     <thead><tr style="text-align:left;color:#6B7B85"><th>#</th><th>${T('ด้าน','Area')}</th><th>${T('น้ำหนัก','Weight')}</th><th>${T('สัดส่วน','Share')}</th><th>${T('คำถาม (ไทย)','Question (Thai)')}</th><th>${T('คำถาม (English)','Question (English)')}</th><th></th></tr></thead>
     <tbody>${c.items.map((it,i)=>`<tr data-i="${i}" style="border-top:1px solid #EEF2F4;vertical-align:top">
      <td style="padding:6px 4px">${i+1}</td>
      <td><select data-f="dom" style="font:inherit;max-width:140px">${dl.map((d,j)=>`<option value="${j}"${+it.dom===j?' selected':''}>${esc(d)}</option>`).join('')}</select></td>
      <td><input data-f="w" type="number" step="0.1" min="0" value="${it.w}" style="font:inherit;width:64px"></td>
      <td style="color:#2E8079;white-space:nowrap">${wi.share(it).toFixed(1)}%</td>
      <td><textarea data-f="th" rows="2" style="font:inherit;width:100%;min-width:200px">${esc(it.th)}</textarea></td>
      <td><textarea data-f="en" rows="2" style="font:inherit;width:100%;min-width:200px">${esc(it.en)}</textarea></td>
      <td style="white-space:nowrap"><button data-a="up" title="up">↑</button><button data-a="dn" title="down">↓</button><button data-a="rm" title="remove">✕</button></td></tr>`).join('')}</tbody>
    </table>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center">
     <button class="cta-secondary" style="width:auto;margin:0" id="aAdd">＋ ${T('เพิ่มคำถาม','Add question')}</button>
     <span style="flex:1;color:#6B7B85;font-size:12.5px">${c.items.length} ${T('ข้อ','items')} · ${T('น้ำหนักรวม','total weight')} ${wi.W.toFixed(1)} = 100%</span>
     <button class="cta-secondary" style="width:auto;margin:0" id="aReset">${T('คืนค่าเริ่มต้นชุดนี้','Reset this set')}</button>
     <button class="cta-primary" style="width:auto;margin:0" id="aSave">💾 ${T('บันทึกร่าง','Save draft')}</button>
    </div>
   </div>
   <label style="display:flex;gap:8px;align-items:center;margin:12px 0"><input type="checkbox" id="aPrev"${assessUseDraft()?' checked':''}> ${T('ทดลองใช้ร่างในแบบประเมินบนเครื่องนี้ (ผู้ปกครองยังไม่เห็นจนกว่าจะส่งขึ้นเว็บ)','Try the draft in the tests on this device (parents don’t see it until you publish)')}</label>
   <p style="font-size:12.5px;color:#6B7B85">${T('ส่งขึ้นเว็บ: ระบบจะดาวน์โหลดไฟล์ assess-data.js ให้อัปโหลดแทนไฟล์เดิมใน GitHub repo Tinysteptest (หรือส่งให้ Claude ช่วยอัปโหลด) แล้วผู้ปกครองทุกเครื่องจะเห็นชุดใหม่','Publish downloads assess-data.js. Upload it over the old file in the Tinysteptest GitHub repo (or ask Claude to), and every parent then gets the new set.')}</p>
  </div>`;
  const q=s=>w.querySelector(s);
  q('#aX').onclick=()=>{ if(st.dirty&&!confirm(T('ยังไม่ได้บันทึก ปิดเลยไหม','Unsaved changes. Close anyway?'))) return; close(); };
  q('#aKey').onchange=e=>{ if(st.dirty&&!confirm(T('ยังไม่ได้บันทึก เปลี่ยนชุดเลยไหม','Unsaved changes. Switch anyway?'))){ e.target.value=st.key; return; } st.key=e.target.value; st.cfg=getCfg(st.key); st.dirty=false; draw(); };
  const mark=()=>{ st.dirty=true; };
  const redraw=()=>setTimeout(draw,0); /* after the blur that fired 'change' */
  q('#aPts').onchange=e=>{ const v=e.target.value.split(/[,\s]+/).filter(Boolean).map(Number); if(v.length!==nOpt||v.some(isNaN)){ alert(T(`ใส่ตัวเลข ${nOpt} ค่า คั่นด้วยจุลภาค`,`Enter ${nOpt} numbers separated by commas`)); e.target.value=c.pts.join(', '); return; } c.pts=v; mark(); redraw(); };
  q('#aC0').onchange=e=>{ c.cut[0]=Math.max(0,Math.min(100,+e.target.value||0)); if(c.cut[0]>c.cut[1]) c.cut[1]=c.cut[0]; mark(); redraw(); };
  q('#aC1').onchange=e=>{ c.cut[1]=Math.max(0,Math.min(100,+e.target.value||0)); if(c.cut[1]<c.cut[0]) c.cut[0]=c.cut[1]; mark(); redraw(); };
  w.querySelectorAll('tbody tr').forEach(tr=>{ const i=+tr.dataset.i;
    tr.querySelectorAll('[data-f]').forEach(f=>f.onchange=()=>{ const k=f.dataset.f; c.items[i][k]= k==='w'?Math.max(0,+f.value||0): k==='dom'?+f.value : f.value; mark(); if(k==='w') redraw(); });
    tr.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=b.dataset.a, I=c.items;
      if(a==='rm'){ if(I.length<=1) return; I.splice(i,1); } else if(a==='up'&&i>0){ [I[i-1],I[i]]=[I[i],I[i-1]]; } else if(a==='dn'&&i<I.length-1){ [I[i+1],I[i]]=[I[i],I[i+1]]; } mark(); redraw(); }); });
  q('#aAdd').onclick=()=>{ c.items.push({th:'',en:'',dom:0,w:1}); mark(); redraw(); };
  q('#aReset').onclick=()=>{ if(!confirm(T('คืนค่าเริ่มต้นของชุดนี้?','Reset this set to the built-in default?'))) return; const d=draft(); delete d.tests[st.key]; saveDraft(d); st.cfg=getCfg(st.key); st.dirty=false; draw(); };
  q('#aSave').onclick=()=>{ if(c.items.some(it=>!String(it.th).trim())) return alert(T('มีคำถามภาษาไทยที่ว่างอยู่','A Thai question is empty')); const d=draft(); d.tests[st.key]=JSON.parse(JSON.stringify(c)); saveDraft(d); st.dirty=false; draw(); };
  q('#aPrev').onchange=e=>{ try{ e.target.checked?localStorage.setItem('tsk-assess-preview','1'):localStorage.removeItem('tsk-assess-preview'); }catch(x){} };
  q('#aXls').onclick=exportXlsx; q('#aImp').onchange=e=>{ const f=e.target.files[0]; if(f) importXlsx(f); e.target.value=''; };
  q('#aPub').onclick=publish;
}
function gNormKeyFor(k){ const [t,v]=k.split('.'); return G_NORMS[t]||G_NORMS[t+'.'+v]; }
function loadX(){ return window.XLSX?Promise.resolve():new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=XLSX_URL; s.onload=ok; s.onerror=()=>no(new Error('xlsx')); document.head.appendChild(s); }); }
function allCfg(){ const o={}; assessAllKeys().forEach(k=>{ o[k]= k===st.key&&st.cfg ? st.cfg : getCfg(k); }); return o; }
function exportXlsx(){ loadX().then(()=>{ const A=allCfg(), qs=[], ss=[];
  Object.entries(A).forEach(([k,c])=>{ const dl=domLabels(k);
    c.items.forEach((it,i)=>qs.push({test_key:k, test_name:keyName(k), no:i+1, domain_no:+it.dom||0, domain_name:dl[+it.dom||0]||'', weight:+it.w, text_th:it.th, text_en:it.en||''}));
    ss.push({test_key:k, test_name:keyName(k), points:c.pts.join(','), cut1_pct:c.cut[0], cut2_pct:c.cut[1], levels:(k.startsWith('devmilestone')?ASSESS_LEVELS.dev:ASSESS_LEVELS.concern).map(TL).join(' / ')}); });
  const wb=XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(qs), 'questions');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(ss), 'settings');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([[T('วิธีใช้','How to use')],[T('แก้ชีต questions: ข้อความ ด้าน (domain_no) น้ำหนัก (weight) เพิ่ม/ลบแถวได้ ห้ามแก้ test_key','Edit the questions sheet: text, area (domain_no), weight; add or delete rows; keep test_key as is')],[T('แก้ชีต settings: points = คะแนนแต่ละคำตอบ คั่นด้วยจุลภาค, cut1_pct / cut2_pct = เส้นแบ่งระดับเป็น %','Edit settings: points = points per answer, comma separated; cut1_pct / cut2_pct = level cut-offs in %')],[T('คะแนนรวม = Σ(คะแนนคำตอบ × น้ำหนัก) ÷ คะแนนเต็ม × 100%','Total = Σ(answer points × weight) ÷ maximum × 100%')],[T('แก้เสร็จแล้วกด Import Excel ในหน้านี้','When done, use Import Excel on this page')]]), 'readme');
  XLSX.writeFile(wb, 'tinysteps-assessments-'+new Date().toISOString().slice(0,10)+'.xlsx');
 }).catch(()=>alert(T('โหลดตัวอ่าน Excel ไม่ได้ ลองเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่','Could not load the Excel library. Check the connection and try again.'))); }
function importXlsx(file){ loadX().then(()=>file.arrayBuffer()).then(buf=>{ const wb=XLSX.read(buf,{type:'array'});
  const Q=XLSX.utils.sheet_to_json(wb.Sheets['questions']||wb.Sheets[wb.SheetNames[0]]||{},{defval:''}), S=wb.Sheets['settings']?XLSX.utils.sheet_to_json(wb.Sheets['settings'],{defval:''}):[];
  const keys=new Set(assessAllKeys()), out={}, errs=[];
  Q.forEach((r,n)=>{ const k=String(r.test_key||'').trim(); if(!keys.has(k)){ if(k) errs.push(`questions ${n+2}: test_key “${k}”`); return; }
    const th=String(r.text_th||'').trim(); if(!th) return; const nd=domLabels(k).length, dom=Math.round(+r.domain_no||0);
    (out[k]=out[k]||{items:[]}).items.push({no:+r.no||n, th, en:String(r.text_en||'').trim(), dom:dom>=0&&dom<nd?dom:0, w:Math.max(0,isNaN(+r.weight)?1:+r.weight)}); });
  S.forEach((r,n)=>{ const k=String(r.test_key||'').trim(); if(!keys.has(k)) return; const nOpt=k.startsWith('devmilestone')?3:4;
    const p=String(r.points||'').split(/[,\s]+/).filter(Boolean).map(Number), c0=+r.cut1_pct, c1=+r.cut2_pct, o=out[k]=out[k]||{};
    if(p.length===nOpt&&!p.some(isNaN)) o.pts=p; else if(r.points!=='') errs.push(`settings ${n+2}: points`);
    if(!isNaN(c0)&&!isNaN(c1)&&r.cut1_pct!==''&&r.cut2_pct!=='') o.cut=[Math.max(0,Math.min(100,Math.min(c0,c1))),Math.max(0,Math.min(100,Math.max(c0,c1)))]; });
  const d=draft(); let n=0;
  Object.entries(out).forEach(([k,o])=>{ const base=getCfg(k); if(o.items){ o.items.sort((a,b)=>a.no-b.no); o.items.forEach(i=>delete i.no); base.items=o.items; } if(o.pts) base.pts=o.pts; if(o.cut) base.cut=o.cut; d.tests[k]=base; n++; });
  saveDraft(d); st.cfg=getCfg(st.key); st.dirty=false; draw();
  alert(T(`นำเข้า ${n} ชุดเป็นร่างแล้ว`,`Imported ${n} sets as a draft`)+(errs.length?'\n'+T('ข้ามแถวที่มีปัญหา: ','Skipped rows: ')+errs.slice(0,8).join('; '):''));
 }).catch(e=>alert(T('อ่านไฟล์ไม่ได้: ','Could not read the file: ')+(e&&e.message||e))); }
function publish(){ if(st.dirty&&!confirm(T('ชุดที่เปิดอยู่ยังไม่ได้บันทึก จะส่งเฉพาะที่บันทึกแล้ว ต่อไหม','The open set is unsaved; only saved drafts go out. Continue?'))) return;
  const d=draft(), pub=(window.TSK_ASSESS&&TSK_ASSESS.tests)||{}, all=Object.assign({},pub,d.tests), tests={};
  /* only sets that differ from the built-in ones go out */
  const norm=c=>JSON.stringify({pts:c.pts,cut:c.cut.map(Number),items:c.items.map(i=>({th:i.th,en:i.en||'',dom:+i.dom||0,w:+i.w}))});
  Object.entries(all).forEach(([k,c])=>{ const def=assessDefault(k); if(norm(Object.assign({},def,c))!==norm(def)) tests[k]=c; });
  const js='/* Published question banks for the Tiny Steps assessments.\n   Made by the back office (#admin > "ส่งขึ้นเว็บ") on '+new Date().toISOString()+'.\n   Format: {v:1, tests:{"<test key>":{items:[{th,en,dom,w}], pts:[...], cut:[low%,high%]}}} */\nwindow.TSK_ASSESS = '+JSON.stringify({v:1,tests},null,1)+';\n';
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([js],{type:'text/javascript'})); a.download='assess-data.js'; document.body.appendChild(a); a.click(); a.remove();
  alert(T(`ดาวน์โหลด assess-data.js แล้ว (${Object.keys(tests).length} ชุด) อัปโหลดไฟล์นี้แทนไฟล์เดิมใน repo Tinysteptest`,`assess-data.js downloaded (${Object.keys(tests).length} sets). Upload it over the old file in the Tinysteptest repo.`)); }
window.TSK_ASSESS_ADMIN={open,close};
})();
