/* ================= COMBINED RESULT: all tests in one picture (#combo) =================
   Puts together, on this device only:
     - 6 skills (FM EF LG LN CR SE) from tsk-hub.dev (TSKD1 codes written by the skill tests here)
     - the child's INNR16 temperament from tsk-hub.temper (TSK1, written by the INNR16 site)
     - the parent's INNR16 type from the INNR16 site's own save ('sixteen-v1'), or picked here
     - screening levels from tsk-reports (ADHD, autism, attachment, SDQ, parent mental health, family)
   AI (llm-gateway, action 'chat' task 'combo') links skills x temperament x parent style and lists
   conflicts. The AI only ever gets age, gender, skill scores, temperament scores and the parent type:
   no name and no screening results (CONTRACT §6). If the AI is off or busy, the rules below answer.
   Screening results, conflicts and the reasoning are shown only in the teacher view (back-office login).
   The parent view never names a screening test; a worrying result only adds "talk to the team". */
(function(){
const HUB = 'https://natchanontitle-cloud.github.io/Tinystepkids-krulukpad/';
const INNR = 'https://natchanontitle-cloud.github.io/MBTI-TT/';
const AX = ['FM','EF','LG','LN','CR','SE'];
const DIM = {act:['พลังงาน|Energy','ชอบนิ่ง สงบ|calm','เคลื่อนไหวมาก|very active'],ada:['การปรับตัว|Adapting','ใช้เวลาปรับตัว|needs time','ปรับตัวเร็ว|adapts fast'],emo:['การแสดงอารมณ์|Emotion','แสดงออกเบา|mild','แสดงออกแรง|intense'],sen:['ความไวต่อสิ่งรอบตัว|Sensitivity','ไม่ค่อยถูกรบกวน|rarely bothered','รับรู้ไว|very sensitive'],soc:['การเข้าหาคน|Meeting people','ขอดูก่อน|watches first','เข้าหาเลย|joins right in'],per:['ความจดจ่อ|Focus','เปลี่ยนความสนใจเร็ว|shifts quickly','จดจ่อได้นาน|stays with it']};
const DK = Object.keys(DIM);
/* Tiny Step Kids animals (children never get an INNR16 type): [high side, low side] */
const ANI = {act:['🐯','เสือน้อยพลังเต็ม|Bouncy tiger','🐢','เต่าน้อยใจเย็น|Calm turtle'],ada:['🐿️','กระรอกนักสำรวจ|Explorer squirrel','🐨','โคอาล่าขอเวลา|Take-my-time koala'],emo:['🐵','ลิงน้อยหัวใจดัง|Big-feelings monkey','🐺','หมาป่าน้อยใจนิ่ง|Quiet-hearted wolf'],sen:['🐰','กระต่ายหูไว|Sharp-eared rabbit','🐻','หมีน้อยสบายๆ|Easygoing bear'],soc:['🐶','ลูกหมาเพื่อนเยอะ|Friendly puppy','🦌','กวางน้อยนักสังเกต|Watchful deer'],per:['🐘','ช้างน้อยไม่ยอมแพ้|Never-give-up elephant','🦊','จิ้งจอกน้อยช่างลอง|Curious fox']};
/* parent INNR16 types (same names and function stacks as the INNR16 site) */
const PT = {ESTP:['ซิ่ง|Zip','Se Ti Fe Ni'],ESFP:['จี๊ด|Zest','Se Fi Te Ni'],ISTP:['น็อต|Bolt','Ti Se Ni Fe'],ISFP:['ละมุน|Mellow','Fi Se Ni Te'],ENTJ:['ธง|Banner','Te Ni Se Fi'],ENTP:['พลิก|Flip','Ne Ti Fe Si'],INTJ:['หมาก|Gambit','Ni Te Fi Se'],INTP:['บั๊ก|Bug','Ti Ne Si Fe'],ESTJ:['แกร่ง|Major','Te Si Ne Fi'],ESFJ:['เอื้อ|Hearty','Fe Si Ne Ti'],ISTJ:['มั่น|Steady','Si Te Fi Ne'],ISFJ:['โอบ|Haven','Si Fe Ti Ne'],ENFJ:['อุ่นใจ|Glow','Fe Ni Se Ti'],ENFP:['ปิ๊ง|Spark','Ne Fi Te Si'],INFJ:['เห็น|Sage','Ni Fe Ti Se'],INFP:['ฝัน|Reverie','Fi Ne Si Te']};
const FK = ['Ni','Ne','Si','Se','Ti','Te','Fi','Fe'];
/* screening tests: levels stay on this page; parents never see their names here */
const SCR = {adhd:'ADHD (SNAP-IV)',autism:'ออทิสติก (M-CHAT-R / AQ-10)|Autism (M-CHAT-R / AQ-10)',sdq:'SDQ','attach-child':'Attachment ลูกกับพ่อแม่|Child-parent attachment','attach-childgen':'Attachment ของลูก|Child attachment',cogfunction:'EF (MU.EF / BRIEF-2)',devmilestone:'พัฒนาการ (DSPM / ASQ-3 / TSK)|Development (DSPM / ASQ-3 / TSK)',parentmh:'สุขภาพใจพ่อแม่ (PHQ-9 / GAD-7)|Parent mental health (PHQ-9 / GAD-7)',parentstress:'ความเครียดจากการเลี้ยงลูก|Parenting stress','attach-self':'Attachment ของพ่อแม่|Parent attachment',familyfunc:'การทำงานของครอบครัว|Family function'};
const CHILD_SCR = ['adhd','autism','sdq','attach-child','attach-childgen','cogfunction','devmilestone'];
const LV = {low:'ปกติ|Low',mid:'ควรติดตาม|Watch',high:'ควรปรึกษา|Talk to a professional'};

const curLang = ()=> (typeof lang!=='undefined'?lang:'th');
const th = ()=> curLang()==='th';
const T = (t,e)=> th()?t:e;
const S = s => String(s).split('|')[th()?0:1] ?? String(s).split('|')[0];
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J = (k,d)=>{ try{ const v=JSON.parse(localStorage.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const SKN = k => (typeof TSK_DOM!=='undefined' ? TSK_DOM[th()?'th':'en'][k] : k);
const isStaff = ()=>{ try{ if(sessionStorage.getItem('tsk-admin')==='1') return true; const k=J('tsk-keep',{}); return !!(k&&k.a); }catch(e){ return false; } };

/* ---------- gather everything this device knows ---------- */
function corr(a,b){const m=v=>v.reduce((x,y)=>x+y)/v.length,p=m(a),q=m(b);let n=0,u=0,w=0;a.forEach((x,i)=>{n+=(x-p)*(b[i]-q);u+=(x-p)**2;w+=(b[i]-q)**2});return u&&w?n/Math.sqrt(u*w):0}
function tmpl(t){const o={},W=[1,.8,.35,.15],Q=[.45,.4,.15,.05],fl=f=>f[0]+(f[1]==='i'?'e':'i');PT[t][1].split(' ').forEach((f,i)=>{o[f]=W[i];o[fl(f)]=Q[i]});return FK.map(f=>o[f])}
function typeOfScores(s){ if(!s||FK.some(f=>typeof s[f]!=='number')) return null; const v=FK.map(f=>s[f]); if(Math.max(...v)-Math.min(...v)<12) return null;
  return Object.keys(PT).map(t=>({t,p:corr(v,tmpl(t))})).sort((a,b)=>b.p-a.p)[0].t; }
function parentType(){
  const pick=J('tsk-combo-par',null); if(pick&&pick.t&&PT[pick.t]) return {t:pick.t, from:'pick'};
  const D=J('sixteen-v1',{}); const t=typeOfScores(D&&D.adult); return t?{t, from:'innr'}:null;
}
function gather(){
  const hub=J('tsk-hub',{}), dev=(hub&&hub.dev)||{}, sk={}, src={}, at={};
  Object.keys(dev).map(k=>dev[k]).filter(x=>x&&x.code).sort((a,b)=>b.at-a.at).forEach(x=>{
    const m=/TSKD1\.([a-z0-9]{2,8})\.((?:\d{1,3}|x)(?:-(?:\d{1,3}|x)){5})/i.exec(x.code); if(!m) return;
    m[2].split('-').forEach((v,i)=>{ const k=AX[i]; if(v!=='x'&&sk[k]==null){ sk[k]=Math.min(100,+v); src[k]=m[1].toLowerCase(); at[k]=x.at; } }); });
  let tp=null; const tc=hub&&hub.temper&&hub.temper.code, tm=tc&&/TSK1\.([a-f])\.((?:\d{1,3}|x)(?:-(?:\d{1,3}|x)){5})/i.exec(tc);
  if(tm){ tp={band:tm[1], at:hub.temper.at}; tm[2].split('-').forEach((v,i)=>{ if(v!=='x') tp[DK[i]]=Math.min(100,+v); }); }
  const scr={}; J('tsk-reports',[]).forEach(r=>{ if(r&&r.test&&SCR[r.test]&&!scr[r.test]&&r.lv) scr[r.test]={lv:r.lv, at:r.at, v:r.v||''}; });
  const kid=(typeof KID!=='undefined'&&KID)||{}, ageM=kid.m!=null?kid.m:(()=>{ const k=J('tsk-kid',{}); if(!k.by) return null; const n=new Date(); return (n.getFullYear()-k.by)*12+(n.getMonth()+1-(k.bm||6)); })();
  return {sk, src, at, tp, par:parentType(), scr, ageM, g:kid.g||(J('tsk-kid',{}).g)||''};
}
const has = d => Object.keys(d.sk).length>0;

/* ---------- rules: always run; the AI may replace headline/summary/links/conflicts/retest ---------- */
function animal(tp){ if(!tp) return null; const k=DK.filter(k=>tp[k]!=null).sort((a,b)=>Math.abs(tp[b]-50)-Math.abs(tp[a]-50))[0]; if(!k) return null; const hi=tp[k]>=50, a=ANI[k]; return {k, e:hi?a[0]:a[2], n:S(hi?a[1]:a[3])}; }
function trait(tp){ if(!tp) return ''; return DK.filter(k=>tp[k]!=null&&Math.abs(tp[k]-50)>=15).slice(0,3).map(k=>S(DIM[k][tp[k]>=50?2:1])).join(', ') || T('ค่อนข้างกลางๆ ทุกด้าน','fairly even on every side'); }
function rules(d){
  const sk=d.sk, ks=AX.filter(k=>sk[k]!=null), hi=ks.filter(k=>sk[k]>=70).sort((a,b)=>sk[b]-sk[a]), lo=ks.filter(k=>sk[k]<=50).sort((a,b)=>sk[a]-sk[b]);
  const tp=d.tp||{}, v=k=>tp[k]==null?50:tp[k], P=d.par&&d.par.t, links=[], conf=[];
  const tired=['parentstress','parentmh'].some(k=>d.scr[k]&&d.scr[k].lv!=='low'), mins=tired?10:15;
  if(hi.length&&lo.length) links.push({from:[T('ทักษะเด่น: ','Strength: ')+SKN(hi[0])+' ('+sk[hi[0]]+')', T('ควรเสริม: ','Build up: ')+SKN(lo[0])+' ('+sk[lo[0]]+')'],
    then:T(`ใช้สิ่งที่น้องเก่ง (${SKN(hi[0])}) เป็นทางเข้าไปฝึก${SKN(lo[0])} เช่น เลือกเกมที่น้องถนัด แต่เพิ่มกติกาให้ได้ฝึกด้านที่ควรเสริม`,`Use what your child is good at (${SKN(hi[0])}) as the way in to ${SKN(lo[0])}: pick a game they like and add one rule that trains the weaker area.`)});
  const L=lo[0];
  if(d.tp&&L){
    if(L==='EF'&&v('act')>=65) links.push({from:[SKN('EF'), S(DIM.act[2])], then:T('ฝึกสมาธิผ่านเกมที่ได้ขยับตัว เช่น หยุด-ไป ตามเสียงเพลง แทนการนั่งนิ่งนานๆ','Train focus with moving games like stop-and-go to music, not long sitting.')});
    else if(L==='EF'&&v('per')<=35) links.push({from:[SKN('EF'), S(DIM.per[1])], then:T('แบ่งงานเป็นชิ้นเล็ก 3–5 นาที ทำจบแล้วชมทันที','Split tasks into 3–5 minute pieces and praise right after each one.')});
    if(L==='LN'&&v('soc')<=35) links.push({from:[SKN('LN'), S(DIM.soc[1])], then:T('อ่านนิทานตัวต่อตัวก่อนนอน แล้วถามคำถามง่ายๆ ให้น้องตอบ ไม่เร่ง','Read one-to-one at bedtime and ask easy questions, without rushing.')});
    if(L==='SE'&&v('soc')<=35) links.push({from:[SKN('SE'), S(DIM.soc[1])], then:T('เริ่มจากเล่นกับเพื่อน 1 คนในที่ที่น้องคุ้น แล้วค่อยเพิ่มคน','Start with one friend in a familiar place, then add more people slowly.')});
    if(L==='SE'&&v('emo')>=65) links.push({from:[SKN('SE'), S(DIM.emo[2])], then:T('ตั้งชื่ออารมณ์ให้น้องทุกครั้ง เช่น "หนูโกรธเพราะ…" แล้วค่อยชวนคิดทางออก','Name the feeling every time ("you are angry because…"), then think of a way out together.')});
    if(L==='FM'&&v('per')<=35) links.push({from:[SKN('FM'), S(DIM.per[1])], then:T('งานมือสั้นๆ วันละ 5 นาที เช่น ปั้นดิน ร้อยลูกปัด เปลี่ยนของเล่นบ่อยได้','Short 5-minute hand tasks like clay or beads; changing toys often is fine.')});
    if((L==='LG'||L==='CR')&&v('ada')<=35) links.push({from:[SKN(L), S(DIM.ada[1])], then:T('ให้เล่นของเล่นชิ้นเดิมซ้ำจนคุ้น แล้วค่อยเพิ่มโจทย์ใหม่ทีละนิด','Let your child repeat the same toy until it feels familiar, then add one new challenge at a time.')});
  }
  if(P&&d.tp){
    const E=P[0]==='E', Jd=P[3]==='J', Tk=P[2]==='T', pn=P+' '+S(PT[P][0]), f=[T('พ่อแม่: ','Parent: ')+pn];
    if(v('ada')<=40) links.push({from:f.concat(S(DIM.ada[1])), then:Jd?T('คุณชอบวางแผนอยู่แล้ว บอกน้องล่วงหน้าทุกครั้งที่จะเปลี่ยนกิจกรรม และใช้ตารางภาพแทนการบอกซ้ำ','You already like plans: warn your child before every change and use a picture schedule instead of repeating yourself.'):T('คุณยืดหยุ่น แต่น้องต้องการความแน่นอน ทำกิจวัตร 2–3 อย่างให้เหมือนเดิมทุกวัน','You are flexible but your child needs certainty: keep 2–3 routines exactly the same every day.')});
    if(E&&(v('sen')>=65||v('soc')<=35)) links.push({from:f.concat(S(v('sen')>=65?DIM.sen[2]:DIM.soc[1])), then:T('คุณได้พลังจากคนและความคึกคัก แต่น้องต้องการเวลาดูก่อน ลดเสียงและคนรอบตัวเมื่อพาไปที่ใหม่','You get energy from people and buzz, but your child needs time to watch first. Keep noise and crowds low in new places.')});
    if(!E&&v('act')>=65) links.push({from:f.concat(S(DIM.act[2])), then:T('น้องพลังเยอะกว่าคุณ ชวนเล่นออกแรงนอกบ้านก่อน แล้วค่อยพักเงียบๆ ด้วยกัน','Your child has more energy than you: play actively outside first, then rest quietly together.')});
    if(Tk&&v('emo')>=65) links.push({from:f.concat(S(DIM.emo[2])), then:T('คุณชอบแก้ปัญหาเร็ว แต่น้องอารมณ์แรง รับความรู้สึกก่อน 1 ประโยค แล้วค่อยหาทางแก้','You like to fix things fast, but your child feels strongly: acknowledge the feeling in one sentence first, then solve.')});
    if(!Tk&&v('per')<=35) links.push({from:f.concat(S(DIM.per[1])), then:T('ตั้งเป้าเล็กๆ ที่ทำจบได้ แล้วชมความพยายาม ไม่ต้องรอให้ทำได้ดี','Set small goals your child can finish and praise the effort, not only good results.')});
    if(links.length<3) links.push({from:f.concat(T('น้อง: ','Child: ')+trait(d.tp)), then:Jd?T('เผื่อเวลาเล่นอิสระวันละช่วง ให้น้องได้เลือกเอง','Leave one free-play slot a day where your child chooses.'):T('ทำมุมเล่นที่เป็นระเบียบ ของเล่นน้อยชิ้นแต่หยิบง่าย','Make a tidy play corner with a few toys that are easy to reach.')});
  }
  if(!links.length&&lo.length) links.push({from:[T('ควรเสริม: ','Build up: ')+SKN(lo[0])], then:T(`เล่นเกมที่ฝึก${SKN(lo[0])}ด้วยกันวันละ ${mins} นาที`,`Play a game that trains ${SKN(lo[0])} together for ${mins} minutes a day.`)});
  /* conflicts: shown to the teacher only */
  const lv=k=>d.scr[k]&&d.scr[k].lv;
  if(sk.EF!=null&&sk.EF>=65&&['mid','high'].includes(lv('adhd'))) conf.push(T(`ทักษะสมาธิ (EF ${sk.EF}) ดี แต่ ADHD ${S(LV[lv('adhd')])} ถามผู้ตอบว่าตอบจากช่วงไหนหรือสถานการณ์ไหน (บ้าน/โรงเรียน)`,`Focus skill (EF ${sk.EF}) is good but ADHD is ${S(LV[lv('adhd')])}. Ask which time or setting (home/school) the answers came from.`));
  if(sk.EF!=null&&sk.EF<=40&&lv('adhd')==='low') conf.push(T(`ADHD ปกติ แต่ทักษะสมาธิต่ำ (EF ${sk.EF}) อาจเป็นเรื่องการวางแผนหรือความจำใช้งานมากกว่าซน ครูควรสังเกตน้องจริง 1 ครั้ง`,`ADHD is low but focus skill is low (EF ${sk.EF}). It may be planning or working memory, not hyperactivity. Observe the child once.`));
  if(d.tp&&v('per')>=65&&sk.EF!=null&&sk.EF<=40) conf.push(T(`INNR16 บอกว่าจดจ่อได้นาน แต่ทักษะสมาธิต่ำ (${sk.EF}) น้องอาจจดจ่อเฉพาะสิ่งที่ชอบ`,`INNR16 says the child stays with things, but focus skill is low (${sk.EF}). They may focus only on what they love.`));
  if(d.tp&&v('per')<=35&&sk.EF!=null&&sk.EF>=65) conf.push(T(`INNR16 บอกว่าเปลี่ยนความสนใจเร็ว แต่ทักษะสมาธิสูง (${sk.EF}) อาจเพราะตอนประเมินได้ทำสิ่งที่ชอบ`,`INNR16 says attention shifts quickly, but focus skill is high (${sk.EF}). The test may have used favourite activities.`));
  if(d.tp&&v('soc')>=65&&sk.SE!=null&&sk.SE<=40) conf.push(T(`INNR16 บอกว่าชอบเข้าหาคน แต่ทักษะอารมณ์และสังคมต่ำ (${sk.SE}) ดูว่าน้องเข้าหาได้แต่เล่นต่อไม่ได้หรือเปล่า`,`INNR16 says the child joins in readily, but social skill is low (${sk.SE}). Check whether they join but cannot keep playing.`));
  if(['mid','high'].includes(lv('autism'))&&d.tp&&v('soc')>=65) conf.push(T('ผลคัดกรองออทิสติกควรติดตาม แต่ INNR16 บอกว่าเข้าหาคนเก่ง ดูคุณภาพการเล่นกับคนอื่น ไม่ใช่แค่ความกล้า','Autism screening needs follow-up but INNR16 says the child joins in readily. Look at the quality of social play, not only boldness.'));
  if(lv('devmilestone')==='low'&&lo.some(k=>sk[k]<=30)) conf.push(T(`ผลพัฒนาการรวมตามวัย แต่มีบางด้านต่ำมาก (${lo.filter(k=>sk[k]<=30).map(SKN).join(', ')}) ตรวจว่าทำชุดคำถามตามอายุจริง`,`Overall development is on track but some areas are very low (${lo.filter(k=>sk[k]<=30).map(SKN).join(', ')}). Check the age set used.`));
  const old=Object.keys(d.at).filter(k=>Date.now()-d.at[k]>180*864e5); if(old.length) conf.push(T(`คะแนน ${old.map(SKN).join(', ')} เก่ากว่า 6 เดือน ควรทำใหม่ก่อนใช้วางแผน`,`Scores for ${old.map(SKN).join(', ')} are over 6 months old. Redo them before planning.`));
  if(d.tp&&d.ageM!=null){ const want=d.ageM<36?'a':d.ageM<72?'b':d.ageM<120?'c':d.ageM<156?'d':d.ageM<192?'e':'f'; if(want!==d.tp.band) conf.push(T('INNR16 ของน้องทำในช่วงอายุคนละช่วงกับอายุตอนนี้ ควรทำใหม่','The child INNR16 was done in a different age band from the current age. Redo it.')); }
  /* consult: from screening, written by code (never by the AI) */
  const childLv=CHILD_SCR.map(lv).filter(Boolean), risk=childLv.includes('high'), watch=childLv.includes('mid');
  const consult=risk?T('ควรคุยกับทีม Tiny Step Kids หรือผู้เชี่ยวชาญด้านพัฒนาการเด็กภายในเดือนนี้ เพื่อดูน้องให้ละเอียดขึ้น','Please talk with the Tiny Step Kids team or a child development specialist this month for a closer look.')
    :watch?T('มีบางเรื่องที่ควรติดตาม ถ้า 1–2 เดือนแล้วยังไม่ดีขึ้น ทักมาคุยกับทีมได้เลย','A few things are worth watching. If they have not improved in 1–2 months, message the team.'):'';
  const anA=animal(d.tp);
  const headline=T(`น้อง${anA?'เป็น'+anA.n+' ':''}ที่เก่ง${hi.length?SKN(hi[0]):'หลายด้านพอๆ กัน'} และกำลังฝึก${lo.length?SKN(lo[0]):'ทุกด้านไปพร้อมกัน'}`,
    `${anA?'A '+anA.n+' who':'Your child'} is good at ${hi.length?SKN(hi[0]):'many things equally'} and is working on ${lo.length?SKN(lo[0]):'everything at once'}`);
  const summary=T(`${d.tp?'นิสัยพื้นฐานของน้องคือ'+trait(d.tp)+' ':''}ทักษะที่เด่นคือ${hi.map(SKN).join(' และ ')||'อยู่ในเกณฑ์ใกล้เคียงกัน'} ส่วนที่ควรเสริมคือ${lo.map(SKN).join(' และ ')||'ยังไม่มีด้านที่ต่ำชัดเจน'} วิธีที่เข้ากับน้องที่สุดคือฝึกผ่านการเล่นสั้นๆ วันละ ${mins} นาที${P?' ในแบบที่เข้ากับสไตล์ของคุณ':''}`,
    `${d.tp?'Your child’s basic temperament: '+trait(d.tp)+'. ':''}Strongest: ${hi.map(SKN).join(' and ')||'all areas are close'}. To build up: ${lo.map(SKN).join(' and ')||'no clearly low area yet'}. What suits your child best is short play, ${mins} minutes a day${P?', in a way that fits your own style':''}.`);
  const retest=[...lo.slice(0,2).map(k=>({test:T('แบบประเมินพัฒนาการ: ','Development check: ')+SKN(k), why:T('ดูว่าดีขึ้นไหมหลังฝึก 3 เดือน','See if it improved after 3 months of practice')})),
    {test:T('INNR16 โหมดลูกของฉัน','INNR16 My child mode'), why:T('ดูนิสัยอีกครั้งทุก 6 เดือน (นิสัยเปลี่ยนช้า)','Every 6 months (temperament changes slowly)')}];
  const scrRetest=Object.keys(d.scr).filter(k=>['mid','high'].includes(d.scr[k].lv)).map(k=>({test:S(SCR[k]), why:T('ผล','Result: ')+S(LV[d.scr[k].lv]), staff:1}));
  const reasoning=[T('อ่านคะแนนทักษะ: เด่น ','Read the skill scores: strong ')+(hi.map(SKN).join(', ')||'-')+T(' / ควรเสริม ',' / build up ')+(lo.map(SKN).join(', ')||'-'),
    d.tp?T('อ่านนิสัย INNR16 ลูก: ','Read the child INNR16: ')+trait(d.tp):T('ยังไม่มี INNR16 ของลูก','No child INNR16 yet'),
    P?T('อ่านสไตล์พ่อแม่: ','Read the parent style: ')+P:T('ยังไม่มี INNR16 ของพ่อแม่','No parent INNR16 yet'),
    T('จับคู่ทักษะ × นิสัย × พ่อแม่ → ','Match skills × temperament × parent → ')+links.length+T(' คำแนะนำ',' tips'),
    T('ตรวจผลที่ขัดกัน → ','Check for conflicts → ')+conf.length+T(' จุด',' found')];
  return {headline, summary, links:links.slice(0,5), conflicts:conf, consult, retest, scrRetest, reasoning, focus:lo.slice(0,2), mins};
}

/* ---------- AI through the llm-gateway (no name, no screening) ---------- */
function aiUrl(){ const s=window.TSK_SHOP||{}; if(s.ai) return s.ai; const c=J('tsk-shop-v1',{}); return (c&&(c.ai||c.api))||''; }
function loadShop(){ return new Promise(ok=>{ if(window.TSK_SHOP&&TSK_SHOP.ai) return ok(); const s=document.createElement('script'); s.src=HUB+'products.js'; s.onload=s.onerror=()=>ok(); document.head.appendChild(s); setTimeout(ok,4000); }); }
function askAI(d, again){
  const u=aiUrl(); if(!u) return Promise.reject(new Error('noapi'));
  const tp=d.tp?Object.fromEntries(DK.filter(k=>d.tp[k]!=null).map(k=>[k,d.tp[k]])):null;
  const body={action:'chat', task:'combo', site:'test', lang:th()?'th':'en',
    data:{ageMonths:d.ageM, gender:d.g==='b'||d.g==='g'?d.g:'', skills:d.sk, temperament:tp, parentType:d.par?d.par.t:null}};
  const ctl=window.AbortController?new AbortController():null, tm=setTimeout(()=>ctl&&ctl.abort(),25000);
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),signal:ctl&&ctl.signal})
    .then(r=>r.json()).then(j=>{ clearTimeout(tm); if(!j||j.error||typeof j.headline!=='string') throw new Error((j&&j.error)||'old_gateway'); return j; })
    .catch(e=>{ clearTimeout(tm); if(!again&&/demand|overload|try again|unavailable|busy|503|429/i.test(String(e&&e.message))) return new Promise(ok=>setTimeout(ok,1500)).then(()=>askAI(d,true)); throw e; });
}
function merge(base, o, d){
  const A=v=>Array.isArray(v)?v:[], R=Object.assign({}, base);
  if(o.headline) R.headline=String(o.headline).slice(0,200);
  if(o.summary) R.summary=String(o.summary).slice(0,700);
  const L=A(o.links).filter(l=>l&&l.then).slice(0,5).map(l=>({from:A(l.from).map(String).slice(0,3), then:String(l.then).slice(0,300)})); if(L.length) R.links=L.concat(base.links).slice(0,Math.max(L.length,Math.min(5,L.length+base.links.length,3)));
  const C=A(o.conflicts).map(String).filter(Boolean).slice(0,5); R.conflicts=base.conflicts.concat(C.filter(c=>base.conflicts.indexOf(c)<0));
  const RT=A(o.retest).filter(r=>r&&r.test).slice(0,4).map(r=>({test:String(r.test).slice(0,80), why:String(r.why||'').slice(0,160)})); if(RT.length) R.retest=RT;
  const RS=A(o.reasoning).map(String).slice(0,6); if(RS.length) R.reasoning=RS;
  /* code guards: consult and the product focus come from the code, never from the AI */
  R.consult=base.consult; R.focus=base.focus;
  return R;
}

/* ---------- view ---------- */
let state=null, view='parent';
function radar(sk){
  const W=260, c=130, r=95, pt=(i,v)=>{ const a=-Math.PI/2+i*2*Math.PI/6; return [c+Math.cos(a)*r*v, c+Math.sin(a)*r*v]; };
  const ring=f=>AX.map((_,i)=>pt(i,f).join(',')).join(' ');
  const poly=AX.map((k,i)=>pt(i,(sk[k]==null?0:sk[k])/100).join(',')).join(' ');
  const lab=AX.map((k,i)=>{ const [x,y]=pt(i,1.2); return `<text x="${x}" y="${y}" font-size="11" text-anchor="middle" dominant-baseline="middle" fill="#3C4A54">${esc(SKN(k))}${sk[k]!=null?' '+sk[k]:''}</text>`; }).join('');
  return `<svg viewBox="-80 -10 420 280" width="100%" style="max-width:400px;display:block;margin:0 auto" role="img" aria-label="${esc(T('ทักษะ 6 ด้าน','6 skills'))}">
   ${[1,.66,.33].map(f=>`<polygon points="${ring(f)}" fill="none" stroke="#dbe8ef"/>`).join('')}
   <polygon points="${poly}" fill="rgba(78,184,175,.28)" stroke="#2E8079" stroke-width="2"/>${lab}</svg>`;
}
function retestDate(){ return new Date(Date.now()+90*864e5).toLocaleDateString(th()?'th-TH':'en-GB',{day:'numeric',month:'long',year:'numeric'}); }
function missing(d){
  const m=[];
  if(!has(d)) m.push(`<li>${T('ทักษะ 6 ด้าน: ทำ "พัฒนาการเด็กโดยรวม" ชุดของ Tiny Step Kids','6 skills: do "Overall Child Development", Tiny Step Kids set')} <button class="cta-secondary" data-cb="dev" style="width:auto;display:inline-block;margin:4px 0;padding:6px 12px;font-size:12px">${T('ทำเลย','Start')}</button></li>`);
  if(!d.tp) m.push(`<li>${T('นิสัยของน้อง: ทำ INNR16 โหมด "ลูกของฉัน"','Your child’s temperament: INNR16 "My child" mode')} <a href="${INNR}" target="_blank" rel="noopener">${T('เปิด INNR16','Open INNR16')}</a></li>`);
  if(!d.par) m.push(`<li>${T('สไตล์พ่อแม่: ทำ INNR16 ของตัวคุณ หรือเลือกไทป์ด้านล่าง','Your parenting style: do INNR16 for yourself, or pick your type below')} <a href="${INNR}" target="_blank" rel="noopener">${T('เปิด INNR16','Open INNR16')}</a></li>`);
  return m;
}
function draw(){
  const box=document.getElementById('view-combo'); if(!box) return;
  const d=state?state.d:gather(), staff=isStaff(); if(!staff) view='parent';
  const miss=missing(d), R=state&&state.R;
  const parSel=`<label style="font-size:12px;color:#6B7B85;display:block;margin-top:8px">${T('ไทป์ INNR16 ของพ่อหรือแม่ที่ดูแลหลัก','Main carer’s INNR16 type')}
    <select id="cbPar" style="display:block;margin-top:4px;padding:8px;border-radius:10px;border:1px solid #cfe3ee;font:inherit"><option value="">${d.par&&d.par.from==='innr'?T('จาก INNR16 ในเครื่องนี้: ','From INNR16 on this device: ')+d.par.t:T('ยังไม่ได้ทำ','Not done yet')}</option>
    ${Object.keys(PT).map(t=>`<option value="${t}" ${d.par&&d.par.from==='pick'&&d.par.t===t?'selected':''}>${t} ${esc(S(PT[t][0]))}</option>`).join('')}</select></label>`;
  let h=`<div class="section-head"><div class="eyebrow">${T('ผลรวมทุกแบบทดสอบ','All tests together')}</div><h2>${T('ภาพเดียวของน้อง','One picture of your child')}</h2></div>
   <p style="font-size:13px;color:#6B7B85;margin:0 0 14px">${T('รวมทักษะ 6 ด้าน + นิสัยของน้อง (INNR16) + สไตล์พ่อแม่ แล้วให้ AI เชื่อมเป็นสิ่งที่ทำได้ที่บ้าน ข้อมูลอยู่ในเครื่องนี้เท่านั้น','Puts the 6 skills, your child’s temperament (INNR16) and your parenting style together, and AI turns them into things to do at home. Everything stays on this device.')}</p>`;
  if(staff) h+=`<div style="display:flex;gap:8px;margin-bottom:12px"><button class="${view==='parent'?'cta-primary':'cta-secondary'}" data-cbv="parent" style="margin:0;flex:1">${T('มุมมองพ่อแม่','Parent view')}</button><button class="${view==='teacher'?'cta-primary':'cta-secondary'}" data-cbv="teacher" style="margin:0;flex:1">${T('มุมมองครู','Teacher view')}</button></div>`;
  h+=`<div class="info-block" style="margin-bottom:14px"><h4 style="margin:0 0 8px">✅ ${T('ผลที่มีในเครื่องนี้','Results on this device')}</h4>
   <div style="font-size:13px;line-height:1.8">📈 ${T('ทักษะ 6 ด้าน','6 skills')}: <b>${has(d)?Object.keys(d.sk).length+'/6 '+T('ด้าน','areas'):T('ยังไม่มี','none yet')}</b><br>
   🐾 ${T('นิสัยของน้อง (INNR16)','Child temperament (INNR16)')}: <b>${d.tp?T('มีแล้ว','done'):T('ยังไม่มี','none yet')}</b><br>
   👪 ${T('สไตล์พ่อแม่ (INNR16)','Parent style (INNR16)')}: <b>${d.par?d.par.t+' '+esc(S(PT[d.par.t][0])):T('ยังไม่มี','none yet')}</b>
   ${view==='teacher'?`<br>🔒 ${T('ผลคัดกรอง','Screening')}: <b>${Object.keys(d.scr).length}</b> ${T('แบบ','tests')}`:''}</div>
   ${miss.length?`<ul style="font-size:13px;margin:8px 0 0;padding-left:18px">${miss.join('')}</ul>`:''}${parSel}
   <button class="cta-primary" id="cbRun" style="margin-top:12px" ${has(d)?'':'disabled'}>${R?T('🔄 รวมผลใหม่','🔄 Combine again'):T('✨ รวมผลทุกแบบทดสอบ','✨ Combine all results')}</button>
   <p id="cbHint" style="font-size:12px;color:#6B7B85;margin:6px 0 0">${has(d)?'':T('ต้องมีคะแนนทักษะอย่างน้อย 1 ด้านก่อน','You need at least one skill score first')}</p></div>`;
  if(R){
    const tv=view==='teacher', an=animal(d.tp);
    const temp=d.tp?DK.filter(k=>d.tp[k]!=null).map(k=>`<div style="margin:5px 0;font-size:12px">${esc(S(DIM[k][0]))} · <b>${esc(S(DIM[k][d.tp[k]>=50?2:1]))}</b><div style="height:7px;border-radius:6px;background:#e8f4fd"><i style="display:block;height:100%;width:${d.tp[k]}%;background:#4EB8AF;border-radius:6px"></i></div></div>`).join(''):'';
    const rt=R.retest.concat(tv?R.scrRetest:[]);
    h+=`<div class="info-block" id="cbOut" style="margin-bottom:14px">
     <p style="font-size:11px;color:#6B7B85;margin:0 0 6px">${tv?(state.ai?'🧠 '+T('รวมผลโดย AI','Combined by AI')+' ('+esc(state.src)+')':'⚙️ '+T('รวมผลโดยกฎของระบบ','Combined by rules')+(state.err?' · '+esc(state.err):'')):T('ผลรวมของน้อง · Tiny Step Kids by ครูลูกปัท','Your child’s combined result · Tiny Step Kids by Kru Lukpad')} · ${new Date(state.at).toLocaleDateString(th()?'th-TH':'en-GB')}</p>
     <h3 style="margin:0 0 10px;font-size:18px">${an?an.e+' ':''}${esc(R.headline)}</h3>
     ${radar(d.sk)}
     <p style="font-size:14px;line-height:1.7;color:#3C4A54">${esc(R.summary)}</p>
     ${d.tp?`<h4 style="margin:14px 0 4px">🐾 ${T('นิสัยพื้นฐานของน้อง','Basic temperament')}${an?' · '+an.e+' '+esc(an.n):''}</h4>${temp}`:''}
     ${d.par?`<h4 style="margin:14px 0 4px">👪 ${T('สไตล์พ่อแม่','Parent style')}</h4><p style="margin:0;font-size:13px">${d.par.t} · ${esc(S(PT[d.par.t][0]))}</p>`:''}
     <h4 style="margin:16px 0 6px">🔗 ${T('AI เชื่อมผลเป็นสิ่งที่ทำได้ที่บ้าน','AI links the results into things to do at home')}</h4>
     ${R.links.map(l=>`<div style="background:#F3F9FD;border-radius:12px;padding:9px 12px;margin:6px 0"><div style="font-size:11px;color:#6B7B85">${l.from.map(esc).join(' + ')}</div><b style="font-size:13.5px">→ ${esc(l.then)}</b></div>`).join('')}
     ${R.consult?`<div style="background:#FDECEC;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:13.5px"><b>${T('ควรทำ:','Next step:')}</b> ${esc(R.consult)} <a href="https://line.me/ti/p/gGR4BdBC1w" target="_blank" rel="noopener">LINE</a> · <a href="https://m.me/tinystepkidsbykrulukpad" target="_blank" rel="noopener">Messenger</a></div>`:''}
     ${tv?`<div style="border:2px dashed #F0876B;border-radius:12px;padding:10px 12px;margin:12px 0">
       <h4 style="margin:0 0 6px">⚠️ ${T('ผลที่ขัดกัน (ครูเห็นคนเดียว)','Conflicts (teacher only)')}</h4>${R.conflicts.length?R.conflicts.map(x=>`<div style="font-size:13px;margin:4px 0">• ${esc(x)}</div>`).join(''):`<p style="font-size:12px;color:#6B7B85;margin:0">${T('ไม่พบผลที่ขัดกัน','No conflicts found')}</p>`}
       <h4 style="margin:10px 0 6px">🔒 ${T('ผลคัดกรอง (ครูเห็นคนเดียว)','Screening (teacher only)')}</h4><p style="font-size:12.5px;margin:0">${Object.keys(d.scr).map(k=>esc(S(SCR[k]))+': <b>'+esc(S(LV[d.scr[k].lv]))+'</b>').join(' · ')||T('ยังไม่มี','None yet')}</p>
       <h4 style="margin:10px 0 6px">🧠 ${T('คิดอย่างไร','How it was worked out')}</h4><ol style="font-size:12.5px;margin:0;padding-left:18px">${R.reasoning.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
       <p style="font-size:11px;color:#6B7B85;margin:8px 0 0">${T('AI ได้แค่อายุ เพศ คะแนนทักษะ นิสัย และไทป์พ่อแม่ ไม่ได้ผลคัดกรอง ส่วน "ควรทำ" และของเล่นที่แนะนำมาจากโค้ด','The AI only got age, gender, skill scores, temperament and the parent type, never screening. "Next step" and the picks come from the code.')}</p></div>`:''}
     <h4 style="margin:16px 0 6px">📅 ${T('ทำซ้ำอีกครั้งประมาณ ','Retest around ')}${retestDate()}</h4>
     <ul style="font-size:13px;margin:0;padding-left:18px">${rt.map(r=>`<li>${esc(r.test)}${r.why?' · <span style="color:#6B7B85">'+esc(r.why)+'</span>':''}</li>`).join('')}</ul>
     <div id="cbPicks" style="margin-top:14px"></div>
     <p class="cite" style="margin:10px 0 0">${T('ผลรวมนี้ใช้เพื่อเข้าใจและวางแผน ไม่ใช่การวินิจฉัยหรือการรักษา ของเล่นที่แนะนำเลือกจากคะแนนทักษะ นิสัย และอายุเท่านั้น ไม่ใช้ผลคัดกรอง','This is for understanding and planning, not a diagnosis or treatment. Picks use skill scores, temperament and age only, never screening.')}</p>
     <div style="display:grid;gap:8px;margin-top:12px"><button class="cta-secondary" id="cbPrint" style="margin:0">${T('🖨️ พิมพ์ / บันทึกเป็น PDF (มุมมองพ่อแม่)','🖨️ Print / save as PDF (parent view)')}</button>
     <button class="cta-secondary" id="cbChat" style="margin:0">${T('💬 คุยกับ Tiny Smart ต่อจากผลรวมนี้','💬 Talk to Tiny Smart about this')}</button></div></div>`;
  }
  h+=`<button class="cta-secondary" id="cbHome">${T('กลับหน้าแรก','Back to home')}</button>`;
  box.innerHTML=h;
  box.querySelectorAll('[data-cbv]').forEach(b=>b.onclick=()=>{ view=b.dataset.cbv; draw(); });
  const ps=document.getElementById('cbPar'); ps.onchange=()=>{ try{ if(ps.value) localStorage.setItem('tsk-combo-par',JSON.stringify({t:ps.value,at:Date.now()})); else localStorage.removeItem('tsk-combo-par'); }catch(e){} if(state) state.d=gather(); draw(); };
  document.getElementById('cbRun').onclick=run;
  document.getElementById('cbHome').onclick=()=>{ try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} showView('home'); };
  const dv=box.querySelector('[data-cb="dev"]'); if(dv) dv.onclick=()=>showView('dev');
  if(R){
    const el=document.getElementById('cbPicks');
    if(window.TSK_RECS){ const sk={}; AX.forEach(k=>sk[k]=d.sk[k]!=null?d.sk[k]:null); const tp=d.tp?Object.fromEntries(DK.filter(k=>d.tp[k]!=null).map(k=>[k,d.tp[k]])):null;
      TSK_RECS.mount(el,{lang:curLang(),skills:sk,temper:tp,ageY:d.ageM!=null?d.ageM/12:undefined}); }
    else el.innerHTML=`<a class="cta-secondary" href="${HUB}#shop" target="_blank" rel="noopener" style="display:block;text-align:center">${T('🧩 ดูของเล่นและ Worksheet ในร้าน','🧩 See toys and Worksheets in the shop')}</a>`;
    document.getElementById('cbPrint').onclick=printParent;
    document.getElementById('cbChat').onclick=()=>{ if(window.TSK_AI&&TSK_AI.open) TSK_AI.open(); else window.open('https://line.me/ti/p/gGR4BdBC1w','_blank','noopener'); };
  }
}
async function run(){
  const d=gather(); if(!has(d)) return;
  const btn=document.getElementById('cbRun'), hint=document.getElementById('cbHint');
  btn.disabled=true; hint.textContent=T('Tiny Smart กำลังอ่านผลทุกแบบและเชื่อมให้…','Tiny Smart is reading every result and linking them…');
  const base=rules(d); let R=base, ai=false, src='', err='';
  await loadShop();
  try{ const o=await askAI(d); R=merge(base,o,d); ai=true; src=[o.provider,o.model].filter(Boolean).join(' · ')||'AI'; }
  catch(e){ err=String(e&&e.message||e).slice(0,60); }
  state={d, R, ai, src, err, at:Date.now()};
  try{ localStorage.setItem('tsk-combo-last',JSON.stringify({at:state.at, due:state.at+90*864e5})); }catch(e){}
  draw(); const o=document.getElementById('cbOut'); if(o) o.scrollIntoView({behavior:'smooth'});
}
function printParent(){
  const keep=view; view='parent'; draw();
  const out=document.getElementById('cbOut'); if(!out){ view=keep; return; }
  const c=out.cloneNode(true); c.querySelectorAll('button,#cbPicks').forEach(x=>x.remove());
  const w=window.open('','_blank'); if(!w){ view=keep; draw(); return; }
  w.document.write(`<!doctype html><html lang="${th()?'th':'en'}"><meta charset="utf-8"><title>${T('ผลรวมของน้อง','Combined result')}</title><style>body{font-family:Tahoma,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#23384A}.cite{font-size:11px;color:#6B7B85}a{color:#2E8079}</style>${c.outerHTML}<script>setTimeout(function(){print()},300)<\/script></html>`);
  w.document.close(); view=keep; draw();
}

/* ---------- entry points: #combo, home card, report card, overview ---------- */
function open(){ if(!document.getElementById('view-combo')){ const s=document.createElement('section'); s.className='view'; s.id='view-combo'; document.getElementById('view-overview').after(s); }
  if(state) state.d=gather(); draw(); showView('combo'); try{ if(location.hash!=='#combo') history.replaceState(null,'','#combo'); }catch(e){} }
function homeCard(){
  const h=document.querySelector('#view-home [data-t="libraryChildH"]'); if(!h) return;
  let c=document.getElementById('cbHomeCard'); if(!c){ c=document.createElement('div'); c.id='cbHomeCard'; c.className='info-block'; c.style.cssText='margin-bottom:18px;cursor:pointer;border:2px solid #4EB8AF'; h.before(c); c.onclick=open; }
  const last=J('tsk-combo-last',null), due=last&&Date.now()>last.due;
  c.innerHTML=`<h4 style="margin:0 0 6px;font-size:15px;color:var(--primary)">✨ ${T('ผลรวมทุกแบบทดสอบ','All tests together')}</h4>
   <p style="font-size:13px;color:#3C4A54;margin:0">${due?T('🔔 ครบ 3 เดือนแล้ว ลองทำแบบประเมินอีกครั้ง แล้วรวมผลใหม่ดูว่าน้องเปลี่ยนไปแค่ไหน','🔔 It has been 3 months. Retest and combine again to see how your child has changed.'):T('ทำครบแล้วกดที่นี่ รวมทักษะ 6 ด้าน นิสัยของน้อง และสไตล์พ่อแม่เป็นภาพเดียว พร้อมสิ่งที่ทำได้ที่บ้าน','When you are done, tap here to put the 6 skills, your child’s temperament and your parenting style into one picture, with things to do at home.')}</p>`;
}
const _kr=window.kidReport;
if(typeof _kr==='function'){ window.kidReport=kidReport=function(){ _kr.apply(this,arguments); const box=document.getElementById('kidReport'); if(box&&!box.querySelector('[data-cbopen]')){ const b=document.createElement('button'); b.className='cta-primary'; b.dataset.cbopen='1'; b.style.marginTop='10px'; b.textContent=T('✨ ดูผลรวมทุกแบบทดสอบ','✨ See all tests together'); b.onclick=open; box.appendChild(b); } }; }
const ov=document.getElementById('btnOverviewHome'); if(ov){ const b=document.createElement('button'); b.className='cta-primary'; b.style.marginBottom='10px'; b.textContent=T('✨ รวมผลทุกแบบทดสอบ','✨ Combine all results'); b.onclick=open; ov.before(b); }
const _st=window.applyStaticText;
if(typeof _st==='function'){ window.applyStaticText=applyStaticText=function(){ _st.apply(this,arguments); homeCard(); const v=document.getElementById('view-combo'); if(v&&v.classList.contains('active')){ if(state) state.R=state.ai?state.R:rules(state.d); draw(); } }; }
homeCard();
if(location.hash==='#combo') open();
addEventListener('hashchange',()=>{ if(location.hash==='#combo') open(); });
window.TSK_COMBO={open, gather, rules, typeOfScores};
})();
