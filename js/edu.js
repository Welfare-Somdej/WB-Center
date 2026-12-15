/* =====================================================================
 *  เมนู: สวัสดิการเบิกค่าเล่าเรียนบุตร (FM-HRM-039/02)
 * ===================================================================== */
try {
const ORG='โรงพยาบาลสมเด็จพระบรมราชเทวี ณ ศรีราชา';
/* ผู้ลงนามที่พิมพ์ไว้ในใบเบิก (ข้อ 7–9) — เปลี่ยนชื่อ/ตำแหน่งที่นี่ที่เดียว */
const SIGNERS={
  supervisor:{name:'นายแพทย์ธเนศ จัดวัฒนกุล', pos:'รองผู้อำนวยการ'+ORG},
  checker:{name:'นางสาวรวิสรา กันตรัตนากุล', pos:'บุคลากร'},
  approver:{name:'นายแพทย์ธเนศ จัดวัฒนกุล', pos1:'รองผู้อำนวยการ ปฏิบัติการแทน', pos2:'ผู้อำนวยการ'+ORG}
};
const MONTHS=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const LEVELS=['อนุบาล 3',...[1,2,3,4,5,6].map(n=>'ประถมศึกษาปีที่ '+n),...[1,2,3,4,5,6].map(n=>'มัธยมศึกษาปีที่ '+n),...[1,2,3].map(n=>'ปวช. ปีที่ '+n),...[1,2].map(n=>'ปวส. ปีที่ '+n),...[1,2,3,4,5,6].map(n=>'ปริญญาตรี ชั้นปีที่ '+n)];
// รายชื่อสถานศึกษา — โหลดจากชีต "สถานศึกษา" (เพิ่ม/แก้ไขในชีตได้เลย)
let SCHOOLS=[];
const DUPLEX_ICON='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3 2 21h20L12 3z"/><path d="M12 10v5M12 18v.5"/></svg>';
const fmt=n=>(+n||0).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
const thisBE=new Date().getFullYear()+543;

const blankChild=()=>({name:'',dob:{d:'',m:'',y:''},ordF:'',ordM:'',rep:false,repOrd:'',repName:'',repDob:{d:'',m:'',y:''},repDod:{d:'',m:'',y:''},school:'',district:'',province:'',level:'',t1:{on:false,year:String(thisBE),amt:''},t2:{on:false,year:String(thisBE),amt:''}});
const blank=()=>({id:'',emp:{name:'',position:'',code:''},sp:{name:'',status:'',rcType:'',rcPos:'',rcDept:'',govPos:'',govDept:'',pvt:''},reason:'',pay:{fee:false,tuition:true},children:[blankChild()],claim:{mode:'full',amt:''},cert:{c1:true,c2:false,c3:false,c3amt:''}});
let S=blank(), schoolsLoaded=false;

const get=(o,p)=>p.split('.').reduce((a,k)=>a?.[k],o);
const set=(o,p,v)=>{const k=p.split('.');const last=k.pop();k.reduce((a,x)=>a[x],o)[last]=v};

/* ---------- ส่วนประกอบฟอร์ม ---------- */
const txt=(k,lab,req,extra='')=>`<div class="${extra}"><label class="l" for="${k}">${lab}${req?' <i>*</i>':''}</label><input type="text" id="${k}" data-k="${k}" value="${esc(get(S,k))}" autocomplete="off"><div class="err" data-e="${k}"></div></div>`;
const radio=(k,v,lab)=>`<label class="opt"><input type="radio" name="${k}" data-k="${k}" value="${v}" ${get(S,k)===v?'checked':''}><span>${lab}</span></label>`;
const chk=(k,lab)=>`<label class="opt"><input type="checkbox" data-k="${k}" ${get(S,k)?'checked':''}><span>${lab}</span></label>`;
function dateSel(k,lab,req,minY,maxY){const v=get(S,k);let y='';for(let i=maxY;i>=minY;i--)y+=`<option ${v.y==i?'selected':''}>${i}</option>`;
 return `<div><label class="l">${lab}${req?' <i>*</i>':''}</label><div class="dob">
 <select data-k="${k}.d" aria-label="วัน"><option value="">วัน</option>${Array.from({length:31},(_,i)=>`<option ${v.d==i+1?'selected':''}>${i+1}</option>`).join('')}</select>
 <select data-k="${k}.m" aria-label="เดือน"><option value="">เดือน</option>${MONTHS.map((m,i)=>`<option value="${i+1}" ${v.m==i+1?'selected':''}>${m}</option>`).join('')}</select>
 <select data-k="${k}.y" aria-label="ปี พ.ศ."><option value="">ปี พ.ศ.</option>${y}</select></div><div class="err" data-e="${k}"></div></div>`}

function childHTML(c,i){const p=`children.${i}`;
 return `<div class="child" data-i="${i}"><header><strong>บุตรคนที่ ${i+1}</strong>${S.children.length>1?`<button type="button" class="btn sm ghost del" data-delchild="${i}">ลบ</button>`:''}</header>
 <div class="grid">
  ${txt(p+'.name','ชื่อ-สกุลบุตร',1)}
  ${dateSel(p+'.dob','วันเดือนปีเกิด',1,thisBE-40,thisBE)}
  ${ageBox(c.dob)}
 </div>
 <fieldset class="lock" ${ageCheck(c.dob).bad?'disabled':''}><div class="grid">
  ${txt(p+'.ordF','เป็นบุตรลำดับที่ (ของบิดา)',1)}
  ${txt(p+'.ordM','เป็นบุตรลำดับที่ (ของมารดา)',1)}
  <div class="full">${chk(p+'.rep','กรณีเป็นบุตรแทนที่บุตรซึ่งถึงแก่กรรมแล้ว')}</div>
  ${c.rep?`<div class="full grid" style="padding-left:12px;border-left:3px solid var(--line)">${txt(p+'.repOrd','แทนที่บุตรลำดับที่')}${txt(p+'.repName','ชื่อบุตรที่ถึงแก่กรรม')}${dateSel(p+'.repDob','เกิดเมื่อ',0,thisBE-40,thisBE)}${dateSel(p+'.repDod','ถึงแก่กรรมเมื่อ',0,thisBE-40,thisBE)}</div>`:''}
  <div class="full combo"><label class="l" for="${p}.school">สถานศึกษา (โรงเรียน / วิทยาลัย / มหาวิทยาลัย) <i>*</i></label>
   <input type="text" id="${p}.school" data-k="${p}.school" data-combo="${i}" value="${esc(c.school)}" placeholder="พิมพ์เพื่อค้นหา เช่น ศรีราชา, บูรพา" autocomplete="off" role="combobox" aria-expanded="false">
   <ul hidden role="listbox"></ul><div class="err" data-e="${p}.school"></div></div>
  ${txt(p+'.district','อำเภอ/เขต',1)}${txt(p+'.province','จังหวัด',1)}
  <div class="full"><label class="l" for="${p}.level">ชั้นที่ศึกษา <i>*</i></label><select id="${p}.level" data-k="${p}.level"><option value="">— เลือกระดับชั้น —</option>${LEVELS.map(l=>`<option ${c.level===l?'selected':''}>${l}</option>`).join('')}</select><div class="err" data-e="${p}.level"></div></div>
  ${[1,2].map(t=>`<div class="full term">${chk(`${p}.t${t}.on`,`เทอม (${t})`)}<div><label class="l">ปี พ.ศ.</label><input type="text" inputmode="numeric" data-k="${p}.t${t}.year" value="${esc(c['t'+t].year)}"></div><div><label class="l">จำนวนเงิน (บาท) <span style="color:var(--red)">ตามใบเสร็จ</span></label><input type="number" min="0" step="0.01" data-k="${p}.t${t}.amt" value="${esc(c['t'+t].amt)}" placeholder="0.00"></div></div>`).join('')}
  <div class="full note" style="margin-top:-4px;display:flex;gap:6px;align-items:flex-start"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2" style="flex:none;margin-top:3px" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg><span><b style="color:var(--ink)">หมายเหตุ:</b> ใส่ยอดตามใบเสร็จ (กรอกจำนวนเงินตามยอดในใบเสร็จรับเงินของสถานศึกษา)</span></div>
  <div class="full err" data-e="${p}.term"></div>
 </div></fieldset></div>`}
/* ---------- ตรวจอายุบุตร: 3 – 25 ปีบริบูรณ์ ณ วันที่กรอก ---------- */
const AGE_MIN=3, AGE_MAX=25;
function ageCheck(dob,ref){if(!dob||!dob.d||!dob.m||!dob.y)return {done:false};
 const y=+dob.y-543,m=+dob.m-1,d=+dob.d,b=new Date(y,m,d);
 if(b.getMonth()!==m)return {done:true,bad:true,invalid:true};
 const t=ref?new Date(ref):new Date();t.setHours(0,0,0,0);
 if(b>t)return {done:true,bad:true,future:true};
 let yy=t.getFullYear()-y,mm=t.getMonth()-m;if(t.getDate()<d)mm--;if(mm<0){yy--;mm+=12}
 return {done:true,age:yy,mon:mm,bad:yy<AGE_MIN||yy>AGE_MAX}}
function ageBox(dob){const a=ageCheck(dob);if(!a.done)return '';
 if(a.invalid)return `<div class="full agebad"><strong>วันเกิดไม่ถูกต้อง</strong> — วันที่นี้ไม่มีอยู่จริงในเดือนที่เลือก</div>`;
 if(a.future)return `<div class="full agebad"><strong>วันเกิดไม่ถูกต้อง</strong> — วันเกิดต้องไม่เกินวันนี้</div>`;
 if(a.bad)return `<div class="full agebad" role="alert"><strong>ไม่สามารถเบิกค่าเล่าเรียนบุตรได้</strong><br>บุตรอายุ ${a.age} ปี ${a.mon} เดือน — เบิกได้เฉพาะบุตรอายุ ${AGE_MIN} ปี ถึง ${AGE_MAX} ปีบริบูรณ์ ข้อมูลส่วนอื่นของบุตรคนนี้จึงถูกล็อกไว้</div>`;
 return `<div class="full ageok">อายุ ${a.age} ปี ${a.mon} เดือน · อยู่ในเกณฑ์เบิกได้ (${AGE_MIN}–${AGE_MAX} ปีบริบูรณ์)</div>`}

function render(){
 const sp=S.sp;
 $('#eduF').innerHTML=`
 <div class="sec"><h3><b>1</b>ข้อมูลผู้ขอเบิก</h3><div class="grid">
  ${txt('emp.name','ชื่อ-สกุล (ข้าพเจ้า)',1)}${txt('emp.position','ตำแหน่ง',1)}
  ${txt('emp.code','เลขประจำตัว 7 หลัก',1)}
  <div><label class="l">สังกัด</label><div class="fixed">${ORG}</div></div></div></div>

 <div class="sec"><h3><b>2</b>บิดา/มารดาของบุตร (คู่สมรส)</h3>
  <div class="grid"><div class="full">${txt('sp.name','ชื่อ-สกุล บิดา/มารดาของบุตร',1).replace('class=""','')}</div></div>
  <label class="l" style="margin-top:12px">สถานะการทำงาน <i>*</i></label>
  <div class="opts">
   ${radio('sp.status','none','ไม่เป็นเจ้าหน้าที่หรือลูกจ้างประจำของสภากาชาดไทย')}
   ${radio('sp.status','rc','เป็นเจ้าหน้าที่ประจำ / ลูกจ้างประจำ ของสภากาชาดไทย')}
   ${sp.status==='rc'?`<div class="sub"><div style="display:flex;gap:4px;flex-wrap:wrap">${radio('sp.rcType','staff','เจ้าหน้าที่ประจำ')}${radio('sp.rcType','perm','ลูกจ้างประจำ')}</div><div class="grid">${txt('sp.rcPos','ตำแหน่ง')}${txt('sp.rcDept','สังกัด')}</div></div>`:''}
   ${radio('sp.status','gov','เป็นพนักงานในหน่วยงานของส่วนราชการหรือของราชการส่วนท้องถิ่น')}
   ${sp.status==='gov'?`<div class="sub grid">${txt('sp.govPos','ตำแหน่ง')}${txt('sp.govDept','สังกัด')}</div>`:''}
   ${radio('sp.status','pvt','เป็นพนักงานหรือลูกจ้างในรัฐวิสาหกิจ หรือบริษัท (เอกชน)')}
   ${sp.status==='pvt'?`<div class="sub">${txt('sp.pvt','ชื่อรัฐวิสาหกิจ / บริษัท')}</div>`:''}
  </div><div class="err" data-e="sp.status"></div></div>

 <div class="sec"><h3><b>3</b>ข้าพเจ้าเป็นผู้มีสิทธิและขอใช้สิทธิเนื่องจาก</h3><div class="opts">
  ${radio('reason','father','เป็นบิดาชอบด้วยกฎหมาย')}${radio('reason','mother','เป็นมารดา')}
  ${radio('reason','divorce','บุตรอยู่ในความปกครองของข้าพเจ้าโดยการสิ้นสุดของการสมรส')}
  ${radio('reason','separate','บุตรอยู่ในความอุปการะเลี้ยงดูของข้าพเจ้าเนื่องจากแยกกันอยู่โดยมิได้หย่าตามกฎหมาย')}
 </div><div class="err" data-e="reason"></div></div>

 <div class="sec"><h3><b>4</b>ข้าพเจ้าได้จ่ายเงินสำหรับการศึกษาของบุตร ดังนี้</h3>
  <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:10px">${chk('pay.fee','(1) เงินบำรุงการศึกษา')}${chk('pay.tuition','(2) เงินค่าเล่าเรียน')}</div>
  <div class="err" data-e="pay" style="margin:-6px 0 10px"></div>
  ${S.children.map(childHTML).join('')}
  ${S.children.length<3?`<button type="button" class="btn" id="eduAddChild">+ เพิ่มบุตร (สูงสุด 3 คน)</button>`:'<p class="note">ใบเบิก 1 ฉบับ กรอกได้สูงสุด 3 คน</p>'}
 </div>

 <div class="sec"><h3><b>5</b>ข้าพเจ้าขอรับเงินสวัสดิการเกี่ยวกับการศึกษาของบุตร</h3>
  <div style="display:flex;gap:4px;flex-wrap:wrap">${radio('claim.mode','full','เต็มจำนวน')}${radio('claim.mode','half','ครึ่งจำนวน')}${radio('claim.mode','short','เฉพาะส่วนที่ยังขาด')}</div>
  <div class="grid" style="margin-top:8px"><div><label class="l" for="claim.amt">เป็นเงิน (บาท) <i>*</i></label><input type="number" min="0" step="0.01" id="claim.amt" data-k="claim.amt" value="${esc(S.claim.amt)}"><div class="err" data-e="claim.amt"></div></div>
  <p class="note" style="align-self:end;margin:0 0 10px">ระบบคำนวณจากยอดที่กรอกในข้อ 4 ให้อัตโนมัติ แก้ไขได้</p></div>
  <div class="total"><span>รวมเป็นเงิน</span><b id="eduTot"></b><span class="note" id="eduTotTxt" style="flex-basis:100%"></span></div></div>

 <div class="sec"><h3><b>6</b>ข้าพเจ้าขอรับรองว่า</h3><div class="opts">
  ${chk('cert.c1','ข้าพเจ้าและบุตรของข้าพเจ้าเป็นผู้มีสิทธิได้รับเงินสวัสดิการค่าเล่าเรียนบุตร ตามระเบียบสภากาชาดไทย ว่าด้วย การบริหารงานทรัพยากรบุคคล พ.ศ. 2567 หมวด 6 และประกาศสภากาชาดไทย เรื่อง หลักเกณฑ์สวัสดิการค่าเล่าเรียนบุตร พ.ศ. 2567 โดยข้อความที่ระบุข้างต้นเป็นความจริง')}
  ${chk('cert.c2','เป็นผู้ใช้สิทธิเบิกเงินช่วยเหลือตามพระราชกฤษฎีกาเงินสวัสดิการเกี่ยวกับการศึกษาบุตรแต่เพียงฝ่ายเดียว')}
  ${chk('cert.c3','คู่สมรสของข้าพเจ้าได้รับการช่วยเหลือจากรัฐวิสาหกิจหรือหน่วยงานของส่วนราชการหรือของราชการส่วนท้องถิ่นต่ำกว่าที่ได้รับจากสภากาชาดไทย')}
  ${S.cert.c3?`<div class="sub" style="max-width:320px"><label class="l">จำนวน (บาท)</label><input type="number" min="0" step="0.01" data-k="cert.c3amt" value="${esc(S.cert.c3amt)}"></div>`:''}
 </div><div class="err" data-e="cert"></div>
 <p class="note" style="margin:12px 0 0">ช่อง “ลงชื่อผู้ขอรับเงินสวัสดิการ” จะเว้นว่างไว้ในใบที่พิมพ์ เพื่อลงลายมือชื่อจริงด้วยปากกาเท่านั้น ส่วน “วันที่” ระบบใส่ให้อัตโนมัติตามวันที่กรอกข้อมูล (พ.ศ.)</p></div>

 <div class="duplex" role="note">${DUPLEX_ICON}<span>หมายเหตุ: กรุณาพิมพ์เอกสาร หน้า-หลังเท่านั้น</span></div>
 <div class="actions"><button type="button" class="btn ghost" id="eduReset">ล้างฟอร์ม</button><button type="submit" class="btn pri">ตรวจสอบและพิมพ์ →</button></div>`;
 calc(false);
}

function sumKids(){return S.children.filter(c=>!ageCheck(c.dob).bad).reduce((a,c)=>a+(c.t1.on?+c.t1.amt||0:0)+(c.t2.on?+c.t2.amt||0:0),0)}
function calc(auto){if(auto){const s=sumKids();if(S.claim.mode==='full')S.claim.amt=s?String(s):'';if(S.claim.mode==='half')S.claim.amt=s?String(Math.round(s/2*100)/100):'';const el=document.getElementById('claim.amt');if(el&&S.claim.mode!=='short')el.value=S.claim.amt}
 $('#eduTot').textContent=fmt(S.claim.amt)+' บาท';$('#eduTotTxt').textContent=S.claim.amt?'('+bahtText(+S.claim.amt)+')':''}

/* ---------- เหตุการณ์ฟอร์ม ---------- */
const RERENDER=/^(sp\.status|children\.\d+\.rep|cert\.c3|children\.\d+\.dob\.[dmy])$/;
$('#eduF').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;
 let v=e.target.type==='checkbox'?e.target.checked:e.target.value;
 if(k==='emp.code'){v=v.replace(/\D/g,'').slice(0,7);e.target.value=v}
 set(S,k,v);
 if(/\.t\d\.amt$/.test(k)){const tk=k.replace('.amt','.on');if(+v>0&&!get(S,tk)){set(S,tk,true);const cb=document.querySelector(`[data-k="${tk}"]`);if(cb)cb.checked=true}}
 if(e.target.dataset.combo!==undefined)showCombo(e.target);
 if(RERENDER.test(k)){render();const dm=k.match(/^children\.(\d+)\.dob\./);if(dm){const a=ageCheck(S.children[+dm[1]].dob);if(a.bad&&!a.invalid&&!a.future)ask('ไม่สามารถเบิกค่าเล่าเรียนบุตรได้',`บุตรคนที่ ${+dm[1]+1} อายุ ${a.age} ปี ${a.mon} เดือน ซึ่งไม่อยู่ในเกณฑ์ ${AGE_MIN} ปี ถึง ${AGE_MAX} ปีบริบูรณ์ กรุณาตรวจสอบวันเกิดอีกครั้ง`,'รับทราบ',1).then(()=>{});const el=document.querySelector(`[data-k="${k}"]`);if(el)el.focus()}return}
 if(/\.t\d\.(amt|on)$|^claim\.mode$/.test(k))calc(true);else if(k==='claim.amt')calc(false);
 const er=document.querySelector(`[data-e="${k.replace(/\.(d|m|y)$/,'')}"]`);if(er){er.textContent='';e.target.classList.remove('bad')}
});
$('#eduF').addEventListener('change',e=>{if(e.target.type==='radio'||e.target.type==='checkbox'){}});
$('#eduF').addEventListener('click',async e=>{
 if(e.target.id==='eduAddChild'){S.children.push(blankChild());render();toast('เพิ่มบุตรคนที่ '+S.children.length)}
 const d=e.target.dataset.delchild;if(d!==undefined&&await ask('ลบข้อมูลบุตร?',`ลบข้อมูลบุตรคนที่ ${+d+1} ออกจากใบเบิกนี้`)){S.children.splice(+d,1);render();calc(true)}
 if(e.target.id==='eduReset'&&await ask('ล้างฟอร์ม?','ข้อมูลที่กรอกในหน้านี้จะถูกล้างทั้งหมด (รายการที่บันทึกไว้ไม่หาย)')){S=blank();render();$('#eduErrs').innerHTML=''}
});
$('#eduF').addEventListener('submit',async e=>{e.preventDefault();if(!validate())return;
 try{const res=await server('saveEduClaim',S);S=res;
 preview(S);toast('บันทึกแล้ว — ตรวจดูความถูกต้องก่อนพิมพ์')}catch(err){}});

/* ---------- ช่องค้นหาสถานศึกษา ---------- */
function showCombo(inp){const ul=inp.parentElement.querySelector('ul');const q=inp.value.trim();
 const lvl=S.children[+inp.dataset.combo].level;const uni=/ปริญญา/.test(lvl);
 let hits=SCHOOLS.filter(s=>!q||s[0].includes(q)||s[2].includes(q)||s[3].includes(q));
 hits.sort((a,b)=>((a[1]==='ม.')!==uni)-((b[1]==='ม.')!==uni));hits=hits.slice(0,40);
 ul.innerHTML=hits.map((s,j)=>`<li role="option" data-j="${SCHOOLS.indexOf(s)}" class="${j===0?'act':''}">${esc(s[0])}<span class="tag">${s[1]}</span><small>อ.${esc(s[2])} จ.${esc(s[3])}</small></li>`).join('')+(q&&!SCHOOLS.some(s=>s[0]===q)?`<li data-own="1">ใช้ชื่อที่พิมพ์: “${esc(q)}”<small>ไม่มีในรายการ — กรอกอำเภอและจังหวัดเอง</small></li>`:'');
 ul.hidden=!ul.children.length;inp.setAttribute('aria-expanded',!ul.hidden)}
function pick(inp,li){const i=+inp.dataset.combo,p=`children.${i}`;const ul=inp.parentElement.querySelector('ul');
 if(li.dataset.j!==undefined){const s=SCHOOLS[+li.dataset.j];S.children[i].school=s[0];S.children[i].district=s[2];S.children[i].province=s[3];inp.value=s[0];
  document.getElementById(p+'.district').value=s[2];document.getElementById(p+'.province').value=s[3];
  for(const k of['school','district','province']){const er=document.querySelector(`[data-e="${p}.${k}"]`);if(er)er.textContent=''}}
 ul.hidden=true;inp.setAttribute('aria-expanded','false')}
document.addEventListener('focusin',e=>{if(e.target.dataset?.combo!==undefined)showCombo(e.target)});
document.addEventListener('mousedown',e=>{const li=e.target.closest('.combo li');if(li){e.preventDefault();pick(li.closest('.combo').querySelector('input'),li)}else if(!e.target.closest('.combo'))document.querySelectorAll('.combo ul').forEach(u=>u.hidden=true)});
document.addEventListener('keydown',e=>{const inp=e.target;if(inp.dataset?.combo===undefined)return;const ul=inp.parentElement.querySelector('ul');if(ul.hidden)return;
 const items=[...ul.children];let a=items.findIndex(x=>x.classList.contains('act'));
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();items[a]?.classList.remove('act');a=(a+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[a].classList.add('act');items[a].scrollIntoView({block:'nearest'})}
 if(e.key==='Enter'&&items[a]){e.preventDefault();pick(inp,items[a])}if(e.key==='Escape'){ul.hidden=true}});

/* ---------- ตรวจข้อมูล ---------- */
function validate(){document.querySelectorAll('.err').forEach(x=>x.textContent='');document.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));
 const E=[];const req=(k,msg)=>{const v=get(S,k);if(!String(v??'').trim())E.push([k,msg])};
 req('emp.name','กรุณากรอกชื่อ-สกุล');req('emp.position','กรุณากรอกตำแหน่ง');
 if(!/^\d{7}$/.test(S.emp.code))E.push(['emp.code','เลขประจำตัวต้องเป็นตัวเลข 7 หลัก']);
 req('sp.name','กรุณากรอกชื่อบิดา/มารดาของบุตร');req('sp.status','กรุณาเลือกสถานะการทำงาน');req('reason','กรุณาเลือกเหตุที่มีสิทธิ');
 if(!S.pay.fee&&!S.pay.tuition)E.push(['pay','เลือกอย่างน้อย 1 ประเภท']);
 S.children.forEach((c,i)=>{const p=`children.${i}`;req(p+'.name','กรุณากรอกชื่อบุตร');if(!c.dob.d||!c.dob.m||!c.dob.y)E.push([p+'.dob','กรุณาเลือกวัน เดือน ปีเกิดให้ครบ']);else{const a=ageCheck(c.dob);if(a.bad){E.push([p+'.dob',a.invalid||a.future?'วันเกิดไม่ถูกต้อง':'ไม่สามารถเบิกค่าเล่าเรียนบุตรได้ (อายุไม่อยู่ในเกณฑ์ 3–25 ปีบริบูรณ์)']);return}}
  req(p+'.ordF','กรอกลำดับบุตร');req(p+'.ordM','กรอกลำดับบุตร');req(p+'.school','กรุณาเลือกหรือพิมพ์ชื่อสถานศึกษา');req(p+'.district','กรอกอำเภอ');req(p+'.province','กรอกจังหวัด');req(p+'.level','กรุณาเลือกระดับชั้น');
  if(!((c.t1.on&&+c.t1.amt>0)||(c.t2.on&&+c.t2.amt>0)))E.push([p+'.term','เลือกเทอมและกรอกจำนวนเงินอย่างน้อย 1 เทอม'])});
 if(!(+S.claim.amt>0))E.push(['claim.amt','กรุณากรอกจำนวนเงินที่ขอรับ']);
 if(!S.cert.c1)E.push(['cert','ต้องติ๊กรับรองข้อแรกก่อนพิมพ์']);
 E.forEach(([k,m])=>{const er=document.querySelector(`[data-e="${k}"]`);if(er)er.textContent=m;document.querySelectorAll(`[data-k="${k}"],[data-k^="${k}."]`).forEach(x=>{if(x.type!=='radio'&&x.type!=='checkbox')x.classList.add('bad')})});
 $('#eduErrs').innerHTML=E.length?`<div class="errbox"><strong>ยังกรอกไม่ครบ ${E.length} จุด</strong> — ช่องที่ต้องแก้ขึ้นกรอบสีแดง</div>`:'';
 if(E.length){(document.querySelector('.bad')||document.querySelector('.err:not(:empty)'))?.scrollIntoView({behavior:'smooth',block:'center'})}
 return !E.length}

/* ---------- แปลงตัวเลขเป็นคำอ่านบาท ---------- */
function bahtText(n){if(!n)return 'ศูนย์บาทถ้วน';const D=['','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'],P=['','สิบ','ร้อย','พัน','หมื่น','แสน'];
 const rd=s=>{let o='';s=String(+s);const L=s.length;for(let i=0;i<L;i++){const d=+s[i],pos=L-i-1;if(!d)continue;
  if(pos===0&&d===1&&L>1)o+='เอ็ด';else if(pos===1&&d===2)o+='ยี่';else if(!(pos===1&&d===1))o+=D[d];o+=P[pos]}return o};
 const grp=s=>{let o='';while(s.length>6){o+=rd(s.slice(0,s.length-6))+'ล้าน';s=s.slice(-6)}return o+(+s?rd(s):'')};
 const [b,st]=(Math.round(n*100)/100).toFixed(2).split('.');let t=(+b?grp(b)+'บาท':'');t+=+st?grp(st)+'สตางค์':'ถ้วน';return t}

/* ---------- หน้า A4 ---------- */
const th=d=>d&&d.d&&d.m&&d.y?`${d.d} ${MONTHS[d.m-1]} ${d.y}`:'';
const F=(v,w,c)=>`<span class="f${c?' fc':''}"${w?` style="flex:0 0 ${w}"`:''}>${esc(v)}</span>`;
const M=(v,w)=>F(v,w,1);
const thDate=iso=>{const d=iso?new Date(iso):new Date();return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()+543}`};
const B=(on,r)=>`<span class="cb${r?' rd':''}${on?' x':''}"></span>`;
function kidBlock(c,n){c=c||blankChild();const has=!!c.name;const term=t=>{const x=c['t'+t];const on=has&&x.on;return `${F(t===1?(has?c.level:''):'',)}`};
 return `<div class="row in1">${n}) บุตรชื่อ${F(c.name)}เกิดเมื่อ${F(th(c.dob),'38mm')}</div>
 <div class="row in2">เป็นบุตรลำดับที่ (ของบิดา)${F(c.ordF)}เป็นบุตรลำดับที่ (ของมารดา)${F(c.ordM)}</div>
 <div class="row in2">(กรณีเป็นบุตรแทนที่บุตรซึ่งถึงแก่กรรมแล้ว) แทนที่บุตรลำดับที่${F(c.rep?c.repOrd:'')}</div>
 <div class="row in2">ชื่อ${F(c.rep?c.repName:'')}เกิดเมื่อ${F(c.rep?th(c.repDob):'','34mm')}ถึงแก่กรรมเมื่อ${F(c.rep?th(c.repDod):'','34mm')}</div>
 <div class="row in2">สถานศึกษา${F(c.school)}อำเภอ${F(c.district,'30mm')}จังหวัด${F(c.province,'28mm')}</div>
 ${[1,2].map(t=>{const x=c['t'+t],on=has&&x.on;return `<div class="row in2">${t===1?`ชั้นที่ศึกษา${F(c.level)}`:'<span style="flex:1"></span>'}<span style="width:3mm"></span>เทอม (${t}) ${B(on,1)}ปี พ.ศ.${F(on?x.year:'','16mm')}จำนวนเงิน${M(on&&+x.amt?fmt(x.amt):'','30mm')}บาท</div>`}).join('')}`}
function pages(s){const sp=s.sp,cm=s.claim,amt=+cm.amt||0;
 const hd=`<div class="hd"><div class="lg"><svg width="22" height="22" viewBox="0 0 26 26"><path d="M9 1h8v8h8v8h-8v8H9v-8H1V9h8z" fill="#d71920"/></svg><br>${ORG}<br>สภากาชาดไทย</div><div class="tt"><b>ใบเบิกเงินสวัสดิการเกี่ยวกับการศึกษาของบุตร</b><br>โปรดทำเครื่องหมาย ✓ ลงใน ☐ พร้อมทั้งกรอกข้อความเท่าที่จำเป็น</div></div>`;
 const ft=n=>`<div class="foot"><span>หน้า ${n} / 2</span><span>FM-HRM-039/02 : 01/11/68</span></div>`;
 const p1=`<div class="paper">${hd}
 <div class="box"><div class="row">1. ข้าพเจ้า${F(s.emp.name)}ตำแหน่ง${F(s.emp.position,'52mm')}</div>
  <div class="row in1">สังกัด${F(ORG)}เลขประจำตัว 7 หลัก${F(s.emp.code,'28mm')}</div></div>
 <div class="box"><div class="row">2. บิดา/มารดาของบุตร ชื่อ${F(sp.name)}</div>
  <div class="row in1">${B(sp.status==='none')}ไม่เป็นเจ้าหน้าที่หรือลูกจ้างประจำของสภากาชาดไทย</div>
  <div class="row in1">${B(sp.status==='rc'&&sp.rcType==='staff')}เป็นเจ้าหน้าที่ประจำ<span style="width:14mm"></span>${B(sp.status==='rc'&&sp.rcType==='perm')}ลูกจ้างประจำ<span style="width:8mm"></span>ตำแหน่ง${F(sp.status==='rc'?sp.rcPos:'')}</div>
  <div class="row in2">สังกัด${F(sp.status==='rc'?sp.rcDept:'')}</div>
  <div class="row in1">${B(sp.status==='gov')}เป็นพนักงานในหน่วยงานของส่วนราชการหรือของราชการส่วนท้องถิ่น</div>
  <div class="row in2">ตำแหน่ง${F(sp.status==='gov'?sp.govPos:'')}สังกัด${F(sp.status==='gov'?sp.govDept:'')}</div>
  <div class="row in1">${B(sp.status==='pvt')}เป็นพนักงานหรือลูกจ้างในรัฐวิสาหกิจ หรือบริษัท(เอกชน)${F(sp.status==='pvt'?sp.pvt:'')}</div></div>
 <div class="box"><div class="row">3. ข้าพเจ้าเป็นผู้มีสิทธิและขอใช้สิทธิเนื่องจาก</div>
  <div class="row in1">${B(s.reason==='father')}เป็นบิดาชอบด้วยกฎหมาย</div><div class="row in1">${B(s.reason==='mother')}เป็นมารดา</div>
  <div class="row in1">${B(s.reason==='divorce')}บุตรอยู่ในความปกครองของข้าพเจ้าโดยการสิ้นสุดของการสมรส</div>
  <div class="row in1">${B(s.reason==='separate')}บุตรอยู่ในความอุปการะเลี้ยงดูของข้าพเจ้าเนื่องจากแยกกันอยู่โดยมิได้หย่าตามกฎหมาย</div></div>
 <div class="box end"><div class="row">4. ข้าพเจ้าได้จ่ายเงินสำหรับการศึกษาของบุตร ดังนี้</div>
  <div class="row" style="justify-content:center;gap:16mm">${'<span>'+B(s.pay.fee)+'(1) เงินบำรุงการศึกษา</span><span>'+B(s.pay.tuition)+'(2) เงินค่าเล่าเรียน</span>'}</div>
  ${[0,1,2].map(i=>kidBlock(s.children[i],i+1)).join('')}</div>
 ${ft(1)}</div>`;
 const line=(m,l)=>`<div class="row in1">${B(cm.mode===m)}<span style="width:32mm">${l}</span>เป็นเงิน${M(cm.mode===m?fmt(amt):'','60mm')}บาท</div>`;
 const p2=`<div class="paper">
 <div class="box"><div class="row">5. ข้าพเจ้าขอรับเงินสวัสดิการเกี่ยวกับการศึกษาของบุตร</div>
  ${line('full','เต็มจำนวน')}${line('half','ครึ่งจำนวน')}${line('short','เฉพาะส่วนที่ยังขาด')}
  <div class="row"><span style="width:52mm;text-align:right">รวมเป็นเงิน</span>${M(fmt(amt),'60mm')}บาท</div>
  <div class="row"><span style="width:50mm"></span>(${M(bahtText(amt),'64mm')})</div></div>
 <div class="box"><div class="row">6. ข้าพเจ้าขอรับรองว่า</div>
  <div class="in1 ml">${B(s.cert.c1)}<span>ข้าพเจ้าและบุตรของข้าพเจ้าเป็นผู้มีสิทธิได้รับเงินสวัสดิการค่าเล่าเรียนบุตร ตามระเบียบสภากาชาดไทย ว่าด้วย การบริหารงานทรัพยากรบุคคล พ.ศ. 2567 หมวด 6 และประกาศสภากาชาดไทย เรื่อง หลักเกณฑ์สวัสดิการค่าเล่าเรียนบุตร พ.ศ. 2567 โดยข้อความที่ระบุข้างต้นเป็นความจริง</span></div>
  <div class="in1 ml">${B(s.cert.c2)}<span>เป็นผู้ใช้สิทธิเบิกเงินช่วยเหลือตามพระราชกฤษฎีกาเงินสวัสดิการเกี่ยวกับการศึกษาบุตรแต่เพียงฝ่ายเดียว</span></div>
  <div class="in1 ml">${B(s.cert.c3)}<span>คู่สมรสของข้าพเจ้าได้รับการช่วยเหลือจากรัฐวิสาหกิจหรือหน่วยงานของส่วนราชการหรือของราชการส่วนท้องถิ่นต่ำกว่าที่ได้รับ</span></div>
  <div class="row in2">จากสภากาชาดไทย จำนวน${M(s.cert.c3&&+s.cert.c3amt?fmt(s.cert.c3amt):'','40mm')}บาท จริง</div>
  <div class="sp"></div>
  <div class="row" style="padding-left:62mm">ลงชื่อ<span class="f"></span>ผู้ขอรับเงินสวัสดิการ</div>
  <div class="row" style="padding-left:71mm;margin-top:1mm">วันที่${M(thDate(s.updated),'60mm')}</div></div>
 <div class="two"><div>7. คำรับรองของผู้บังคับบัญชา<br>เสนอ ผู้อำนวยการ ${ORG}<br><span style="padding-left:6mm">ได้ตรวจใบเบิกเงินสวัสดิการเกี่ยวกับการศึกษาของบุตรฉบับนี้แล้ว</span><br>ขอรับรองว่าผู้เบิกมีสิทธิเบิกได้ตามระเบียบ
   <div class="sp"></div><div class="row">(ลงชื่อ)<span class="f"></span></div><div class="c">(${SIGNERS.supervisor.name})</div><div style="white-space:nowrap">ตำแหน่ง ${SIGNERS.supervisor.pos}</div></div>
  <div>8. เรียน ผู้อำนวยการ<br><span style="padding-left:6mm">ได้ตรวจสอบถูกต้องตามระเบียบแล้ว เห็นสมควรให้เบิกจ่ายได้</span><br><br><span style="padding-left:24mm">จึงเรียนมาเพื่อขออนุมัติ</span>
   <div class="sp"></div><div class="row">(ลงชื่อ)<span class="f"></span>ผู้ตรวจสอบ</div><div class="c">(${SIGNERS.checker.name})</div><div class="c">ตำแหน่ง${SIGNERS.checker.pos}</div><div class="row" style="padding-left:16mm">วันที่<span class="f"></span></div></div></div>
 <div class="box end">9. คำอนุมัติ<br><span style="padding-left:10mm">อนุมัติให้เบิกจ่ายได้</span>
  <div class="sp"></div><div class="sp"></div><div class="row" style="padding:0 40mm">(ลงชื่อ)<span class="f"></span></div>
  <div class="c">(${SIGNERS.approver.name})<br>${SIGNERS.approver.pos1}<br>${SIGNERS.approver.pos2}</div>
  <div class="row" style="padding:0 52mm">วันที่<span class="f"></span></div><div class="sp"></div></div>
 ${ft(2)}</div>`;
 return p1+p2}

/* ---------- มุมมองภายในเมนู ---------- */
function view(v){$('#eduForm').hidden=v!=='form';$('#eduPreview').hidden=v!=='preview';window.scrollTo(0,0)}
function preview(s){$('#eduPaper').innerHTML=pages(s);view('preview')}
/* เริ่มใบเบิกใหม่ (ล้างฟอร์ม) */
$('#eduNew').onclick=async()=>{if(!await ask('กรอกใบเบิกใหม่?','ระบบจะเปิดฟอร์มว่างสำหรับใบเบิกฉบับใหม่\nใบเบิกฉบับนี้บันทึกไว้ในระบบเรียบร้อยแล้ว','กรอกใบเบิกใหม่'))return;S=blank();render();$('#eduErrs').innerHTML='';view('form')};
$('#eduBack').onclick=()=>{render();view('form')};
$('#eduPrint').onclick=async()=>{if(!await ask('ก่อนพิมพ์','กรุณาพิมพ์เอกสาร หน้า-หลังเท่านั้น\n(ตั้งค่าเครื่องพิมพ์เป็น “พิมพ์ 2 ด้าน / Print on both sides”)','รับทราบ พิมพ์เลย'))return;window.print()};

/* เมื่อเปิดเมนูนี้: โหลดรายชื่อสถานศึกษาจากชีต (ครั้งแรกครั้งเดียว) */
VIEW_HOOKS.edu=async()=>{if(S.id){S=blank();render();$('#eduErrs').innerHTML='';view('form')}  /* ใบเบิกที่บันทึกแล้ว เมื่อออกจากเมนูจะแก้ไขไม่ได้อีก */
 if(!schoolsLoaded){try{SCHOOLS=await server('getSchools');schoolsLoaded=true}catch(err){}}};
render();view('form');
} catch (e) { showErr('เบิกค่าเล่าเรียนบุตร', e); }
