/* =====================================================================
 *  หน้าสวัสดิการเบิกค่าเล่าเรียนบุตร (หน้าเดียว): เอกสารประกอบ + อัตราการเบิก + หมายเหตุ
 *  แก้ข้อความ/อัตราได้ที่ตัวแปรด้านล่าง
 * ===================================================================== */
try {
/* ไฟล์แบบฟอร์มที่ผู้ดูแลแนบ เก็บในชีต "เอกสาร" ด้วยรหัสนี้ */
const EFILES = {
  form: { key: 'edu:0',  t: 'แบบฟอร์มการเบิกค่าเล่าเรียนบุตร', list: [] },
  ex:   { key: 'edu:ex', t: 'ตัวอย่างการกรอกแบบฟอร์ม', list: [] }
};
/* อัตราการเบิกค่าเล่าเรียนบุตร (ตามกรมบัญชีกลาง) — ลำดับตัวเลข: [รัฐบาล, เอกชน-รับเงินอุดหนุน, เอกชน-ไม่รับเงินอุดหนุน] */
const EDU_TYPES = ['รัฐบาล', 'เอกชน-รับเงินอุดหนุน', 'เอกชน-ไม่รับเงินอุดหนุน'];
const EDU_RATES = [
  { lv: 'อนุบาล 1-3', ic: '🧸', r: [2900, 2400, 6800] },
  { lv: 'ป.1-ป.6',    ic: '✏️', r: [2000, 2100, 6600] },
  { lv: 'ม.1-ม.3',    ic: '📘', r: [2400, 1650, 7900] },
  { lv: 'ม.4-ม.6',    ic: '🔬', r: [2400, 1600, 8100] }
];
const EDU_UNI = 25000;   // ปริญญาตรี เบิกได้ไม่เกิน (บาท ต่อปี)
const EDU_NOTE = [   // หมายเหตุ (1 บรรทัด = 1 ข้อ)
  'กรณีที่เขียนผิด สามารถลบและแก้ไขได้ โดยต้องเซ็นชื่อกำกับทุกครั้ง',
  'การเบิกค่าเล่าเรียนบุตรตัดรอบวันที่ 27 ของทุกเดือน',
  'นำส่งเอกสารด้วยตนเองที่ งานสวัสดิการและสิทธิประโยชน์ ฝ่ายทรัพยากรบุคคล ชั้น 4 อาคารอนุสรณ์ ๑๐๐ ปี'
];

const money = n => Number(n).toLocaleString('en-US');
const MAXR = Math.max(...EDU_RATES.flatMap(x => x.r));
let efLoading = false, efType = -1, efSeen = false;

const IC = {
  form: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M9.5 12h6M9.5 15h6M9.5 18h4"/>',
  rec: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  cert: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 12h6"/><path d="m15 17 1 4 2-1.5 2 1.5 1-4"/>',
  print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  dup: '<rect x="4" y="3" width="12" height="16" rx="1.5"/><path d="M8 7h12v14H8"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'
};
const ic = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const viewUrl = d => d.fileId ? MEDIA.view(d.fileId) : d.link;
const dlUrl = d => d.fileId ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(d.fileId)}` : d.link;

/* รายการไฟล์ของแต่ละช่อง: form = แบบฟอร์ม, ex = ตัวอย่างการกรอกแบบฟอร์ม */
function filesHTML(g) {
  if (efLoading) return '<div class="ei-file skel" style="height:62px"></div>';
  const list = EFILES[g].list;
  let h = list.map(d => `<div class="ei-file"><span class="ei-fic">${fileIcon(d.type)}</span><b>${esc(d.name)}</b><span class="ei-fbtn">
      <a class="btn sm" href="${esc(viewUrl(d))}" target="_blank" rel="noopener">${ic('print', 17)} ดู / พิมพ์</a>
      ${d.type !== 'LINK' ? `<a class="btn sm pri" href="${esc(dlUrl(d))}" target="_blank" rel="noopener">${ic('dl', 17)} ดาวน์โหลด</a>` : ''}
      ${ADMIN ? `<button class="btn sm" data-ef-rep="${g}:${esc(d.id)}">เปลี่ยนไฟล์</button><button class="btn sm del" data-ef-del="${g}:${esc(d.id)}">ลบ</button>` : ''}</span></div>`).join('');
  if (!list.length) h = `<div class="ei-nofile">${ADMIN ? 'ยังไม่มีไฟล์ — กด “+ แนบไฟล์”' : 'ผู้ดูแลระบบจะแนบไฟล์เร็ว ๆ นี้'}</div>`;
  if (ADMIN) h += `<button class="btn sm pri ei-add" data-ef-add="${g}">+ แนบไฟล์</button>`;
  return h;
}
function rateHTML() {
  return EDU_RATES.map((x, li) => `<article class="ei-lv" style="--d:${li * 90}ms"><header><span class="ei-emo" aria-hidden="true">${x.ic}</span><h3>${esc(x.lv)}</h3></header>
    <ul>${x.r.map((v, t) => `<li class="t${t}${efType >= 0 && efType !== t ? ' dim' : ''}${efType === t ? ' hi' : ''}"><span class="ei-tl">${esc(EDU_TYPES[t])}</span>
      <span class="ei-bar"><i style="--w:${(v / MAXR * 100).toFixed(1)}%"></i></span><b data-n="${v}">${efSeen ? money(v) : '0'}</b><small>.-</small></li>`).join('')}</ul></article>`).join('');
}
function renderEduInfo() {
  const v = $('#view-eduinfo'); if (!v) return;
  $('#efFiles').innerHTML = filesHTML('form');
  $('#efEx').innerHTML = filesHTML('ex');
  $('#efRates').innerHTML = rateHTML();
  $('#efUni').textContent = money(EDU_UNI);
  if (efSeen) v.querySelectorAll('.ei-rate').forEach(e => e.classList.add('seen'));
}
/* ตัวเลขนับขึ้น + แถบเลื่อนเข้า เมื่อเลื่อนมาถึงกล่องอัตรา */
function countUp() {
  efSeen = true; const box = $('#view-eduinfo .ei-rate'); box.classList.add('seen');
  const els = box.querySelectorAll('b[data-n]'); const t0 = performance.now(), dur = reduceMotionG() ? 0 : 900;
  const step = now => { const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3);
    els.forEach(b => b.textContent = money(Math.round(+b.dataset.n * e))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return; en.target.classList.add('in'); io.unobserve(en.target);
  if (en.target.classList.contains('ei-rate') && !efSeen) countUp();
}), { threshold: .15 }) : null;

VIEW_HOOKS.eduinfo = async () => {
  efSeen = false; efType = -1;
  document.querySelectorAll('#efChips button').forEach((b, i) => b.classList.toggle('on', i === 0));
  efLoading = true; renderEduInfo();
  const v = $('#view-eduinfo');
  v.querySelectorAll('.ei-box').forEach(b => { b.classList.remove('in', 'seen'); io ? io.observe(b) : b.classList.add('in'); });
  if (!io) countUp();
  await Promise.all(Object.values(EFILES).map(async f => { try { f.list = await serverQuiet('getDocs', f.key); } catch (err) { f.list = []; } }));
  efLoading = false; renderEduInfo();
};
ROLE_HOOKS.push(() => { if (!$('#view-eduinfo').hidden) renderEduInfo(); });

$('#efChips').addEventListener('click', e => {
  const b = e.target.closest('button[data-t]'); if (!b) return;
  efType = +b.dataset.t;
  document.querySelectorAll('#efChips button').forEach(x => x.classList.toggle('on', x === b));
  $('#efRates').querySelectorAll('li').forEach(li => {
    const t = +li.className.match(/t(\d)/)[1];
    li.classList.toggle('dim', efType >= 0 && efType !== t); li.classList.toggle('hi', efType === t);
  });
});
$('#view-eduinfo').addEventListener('click', async e => {
  const add = e.target.closest('[data-ef-add]'), rep = e.target.closest('[data-ef-rep]'), dl = e.target.closest('[data-ef-del]');
  if (add) { const f = EFILES[add.dataset.efAdd]; openDocModal(f.key, 'แนบไฟล์ — ' + f.t, false, r => { f.list = r; renderEduInfo(); }, f.t); return; }
  if (rep) {   // เปลี่ยนไฟล์ = แนบไฟล์ใหม่ แล้วลบไฟล์เดิม
    const [g, id] = rep.dataset.efRep.split(':'), f = EFILES[g], old = f.list.find(x => x.id === id);
    openDocModal(f.key, 'เปลี่ยนไฟล์ — ' + f.t, false, async r => {
      f.list = r; renderEduInfo();
      try { f.list = await server('deleteDoc', ADMIN.token, id); renderEduInfo(); } catch (err) {}
    }, old ? old.name : f.t);
    return;
  }
  if (dl && await ask('ลบไฟล์นี้?', 'ไฟล์จะถูกลบออกจากหน้านี้ และย้ายไปถังขยะใน Google Drive', 'ลบ')) {
    const [g, id] = dl.dataset.efDel.split(':');
    try { EFILES[g].list = await server('deleteDoc', ADMIN.token, id); window.__docDirty = true; renderEduInfo(); toast('ลบแล้ว'); } catch (err) {}
  }
  const j = e.target.closest('[data-jump]');
  if (j) $(j.dataset.jump).scrollIntoView({ behavior: reduceMotionG() ? 'auto' : 'smooth', block: 'start' });
});
$('#efNote').innerHTML = EDU_NOTE.map(x => `<li>${esc(x)}</li>`).join('');
} catch (e) { showErr('หน้าเบิกค่าเล่าเรียนบุตร', e); }
