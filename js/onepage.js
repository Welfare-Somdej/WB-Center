/* =====================================================================
 *  หน้าเดียว (view: 'one') — ใช้กับเมนูที่มี sec = [หัวข้อ, ...] แทน sub
 *  ทุกหัวข้อแสดงพร้อมกันในหน้าเดียว แต่ละหัวข้อมีไฟล์ที่ผู้ดูแลแนบ/เปลี่ยน/ลบได้
 *  ไฟล์เก็บในชีต "เอกสาร" รหัส <เมนู>:<ลำดับหัวข้อ> (รหัสเดียวกับหัวข้อย่อยเดิม ไฟล์เก่าจึงยังอยู่ครบ)
 * ===================================================================== */
try {
const OP_IC = {
  rule: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  in: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 9v6M9 12l3 3 3-3"/>',
  out: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 15V9M9 12l3-3 3 3"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M9.5 12h6M9.5 15h6"/>',
  print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'
};
const opIc = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${OP_IC[k] || OP_IC.doc}</svg>`;
const opView = d => d.fileId ? MEDIA.view(d.fileId) : d.link;
const opDl = d => d.fileId ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(d.fileId)}` : d.link;
const OP_COLORS = ['#2e8b6a', '#b08a42', '#3d6fb6', '#c0504d', '#7a5cb0', '#2b8a9e'];   // สีของแต่ละขั้น (วนซ้ำ)
let OPM = null, OPL = [], opLoading = false;

function opFiles(i) {
  if (opLoading) return '<div class="op-f skel" style="height:56px"></div>';
  const list = OPL[i] || [];
  let h = list.map(d => `<div class="op-f"><span class="ei-fic">${fileIcon(d.type)}</span><b>${esc(d.name)}</b><span class="ei-fbtn">
      <a class="btn sm" href="${esc(opView(d))}" target="_blank" rel="noopener">${opIc('print', 17)} ดู / พิมพ์</a>
      ${d.type !== 'LINK' ? `<a class="btn sm pri" href="${esc(opDl(d))}" target="_blank" rel="noopener">${opIc('dl', 17)} ดาวน์โหลด</a>` : ''}
      ${ADMIN ? `<button class="btn sm" data-op-rep="${i}:${esc(d.id)}">เปลี่ยนไฟล์</button><button class="btn sm del" data-op-del="${i}:${esc(d.id)}">ลบ</button>` : ''}</span></div>`).join('');
  if (!list.length) h = `<div class="ei-nofile op-none">${ADMIN ? 'ยังไม่มีไฟล์ — กด “+ แนบไฟล์”' : 'ผู้ดูแลระบบจะแนบไฟล์เร็ว ๆ นี้'}</div>`;
  if (ADMIN) h += `<button class="btn sm pri ei-add" data-op-add="${i}">+ แนบไฟล์</button>`;
  return h;
}
function renderOne() {
  const m = OPM; if (!m) return;
  $('#opEyebrow').textContent = 'สวัสดิการและสิทธิประโยชน์';
  $('#opTitle').textContent = m.t;
  $('#opDesc').textContent = m.lead || 'ระเบียบ ตัวอย่าง และแบบฟอร์มทั้งหมด อยู่ในหน้านี้ — กด “ดู / พิมพ์” หรือ “ดาวน์โหลด”';
  $('#opJump').innerHTML = m.sec.map((s, i) => `<button data-jump="#opSec${i}"><i>${i + 1}</i>${esc(s.t)}</button>`).join('');
  /* แบบขั้นตอนตามลำดับ (Timeline): วงกลมเลข + เส้นเชื่อม + การ์ดของแต่ละหัวข้อ */
  $('#opSecs').style.setProperty('--grad', `linear-gradient(${m.sec.map((s, i) => OP_COLORS[i % OP_COLORS.length]).join(',')})`);
  $('#opSecs').innerHTML = m.sec.map((s, i) => `<section class="op-st" id="opSec${i}" style="--c:${OP_COLORS[i % OP_COLORS.length]}">
      <span class="op-nd">${i + 1}</span>
      <div class="op-card"><div class="op-h"><h2>${esc(s.t)}</h2>${s.d ? `<small>${esc(s.d)}</small>` : ''}</div>${opFiles(i)}</div></section>`).join('');
  const n = $('#opNote'); n.hidden = !(m.note && m.note.length);
  if (m.note) $('#opNoteL').innerHTML = m.note.map(x => `<li>${esc(x)}</li>`).join('');
}
VIEW_HOOKS.one = async m => {
  OPM = m; OPL = m.sec.map(() => []); opLoading = true; renderOne();
  OPL = await Promise.all(m.sec.map(async (s, i) => { try { return await serverQuiet('getDocs', m.id + ':' + i); } catch (err) { return []; } }));
  if (OPM === m) { opLoading = false; renderOne(); }
};
ROLE_HOOKS.push(() => { if (!$('#view-one').hidden) renderOne(); });

$('#view-one').addEventListener('click', async e => {
  const m = OPM; if (!m) return;
  const add = e.target.closest('[data-op-add]'), rep = e.target.closest('[data-op-rep]'), del = e.target.closest('[data-op-del]'), j = e.target.closest('[data-jump]');
  if (j) { $(j.dataset.jump).scrollIntoView({ behavior: reduceMotionG() ? 'auto' : 'smooth', block: 'start' }); return; }
  if (add) { const i = +add.dataset.opAdd; openDocModal(m.id + ':' + i, 'แนบไฟล์ — ' + m.sec[i].t, false, r => { OPL[i] = r; renderOne(); }, m.sec[i].t); return; }
  if (rep) {   // เปลี่ยนไฟล์ = แนบไฟล์ใหม่ แล้วลบไฟล์เดิม
    const [i, id] = rep.dataset.opRep.split(':'), old = OPL[i].find(x => x.id === id);
    openDocModal(m.id + ':' + i, 'เปลี่ยนไฟล์ — ' + m.sec[i].t, false, async r => {
      OPL[i] = r; renderOne();
      try { OPL[i] = await server('deleteDoc', ADMIN.token, id); renderOne(); } catch (err) {}
    }, old ? old.name : m.sec[i].t);
    return;
  }
  if (del && await ask('ลบไฟล์นี้?', 'ไฟล์จะถูกลบออกจากหน้านี้ และย้ายไปถังขยะใน Google Drive', 'ลบ')) {
    const [i, id] = del.dataset.opDel.split(':');
    try { OPL[i] = await server('deleteDoc', ADMIN.token, id); window.__docDirty = true; renderOne(); toast('ลบแล้ว'); } catch (err) {}
  }
});
} catch (e) { showErr('หน้าเดียว', e); }
