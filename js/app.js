/* =====================================================================
 *  เมนู / เปลี่ยนหน้า / ค้นหา / ผู้ดูแลระบบ / เครื่องมือกลาง
 * ===================================================================== */

/* ---------- รายการเมนูด้านซ้าย ----------
 *  id   = รหัสเมนู (ห้ามซ้ำ)       t = ชื่อที่แสดง        i = ไอคอน (ดู ICONS)
 *  sub  = หัวข้อย่อย (ถ้ามี)        view = หน้าจอเฉพาะ (ไม่ระบุ = หน้าเอกสารอัตโนมัติ)
 *  hide = ไม่แสดงในเมนู   parent = เมนูที่ไฮไลต์แทนเมื่อเปิดหน้านี้
 *  subView = หน้าจอเฉพาะของบางหัวข้อย่อย เช่น { 2: 'edu' }   defaultSub = หัวข้อย่อยที่เปิดเมื่อกดจากปุ่มลัด
 *  เพิ่มเมนูเอกสารใหม่: เพิ่มบรรทัดเดียวที่นี่ก็ใช้งานได้ทันที (ผู้ดูแลอัปโหลดเอกสารเองได้)
 */
const MENUS = [
  { id: 'home', t: 'หน้าหลัก', i: 'home', view: 'home' },
  { g: 'งานสวัสดิการและสิทธิประโยชน์' },
  /* หน้าเบิกค่าเล่าเรียนบุตร: แสดงเนื้อหาทั้งหมดในหน้าเดียว (js/eduinfo.js) — eduform = หน้ากรอกใบเบิกออนไลน์ (ไม่แสดงในเมนู) */
  { id: 'edu',  t: 'สวัสดิการเบิกค่าเล่าเรียนบุตร', i: 'edu', view: 'eduinfo', desc: 'เอกสารประกอบ / อัตราการเบิก / แบบฟอร์ม' },
  { id: 'eduform', parent: 'edu', hide: true, t: 'กรอกใบเบิกค่าเล่าเรียนบุตรออนไลน์', i: 'edu', view: 'edu' },
  { id: 'med',  t: 'สวัสดิการค่ารักษาพยาบาล', i: 'med', sub: ['เปิดสิทธิรักษาพยาบาล', 'ระเบียบ', 'แบบฟอร์มเบิกค่ารักษาพยาบาล', 'คำแนะนำ'],
    /* file = ไฟล์แบบฟอร์มในโฟลเดอร์ forms บน GitHub (มีปุ่ม ดู/พิมพ์ และ ดาวน์โหลด)   dl = ชื่อไฟล์ตอนดาวน์โหลด   tip = หมายเหตุ (กรอบสีเขียว) */
    info: { 2: { h: 'แบบฟอร์มเบิกค่ารักษาพยาบาล — ดาวน์โหลดและพิมพ์', items: [
      { t: 'ไฟล์ที่ 1 : สำหรับบุคลากรภายในโรงพยาบาลสมเด็จฯ ณ ศรีราชา', note: 'แบบคำขอการมีสิทธิรับเงินค่ารักษาพยาบาล (FM-HRM-037/02)', file: 'forms/FM-HRM-037-02.pdf', dl: 'แบบฟอร์มเบิกค่ารักษาพยาบาล_บุคลากรภายใน_FM-HRM-037-02.pdf' },
      { t: 'ไฟล์ที่ 2 : สำหรับบุคลากรเกษียณ', note: 'แบบคำขอการมีสิทธิรับเงินค่ารักษาพยาบาล ของสภากาชาดไทย (เจ้าหน้าที่บำนาญ)', file: 'forms/medical-claim-retiree.pdf', dl: 'แบบฟอร์มเบิกค่ารักษาพยาบาล_บุคลากรเกษียณ.pdf',
        tip: 'หมายเหตุ : สามารถฝากส่งเอกสารได้ที่ งานสวัสดิการและสิทธิประโยชน์ ชั้น 4 อาคารอนุสรณ์ ๑๐๐ ปี ในวันและเวลาราชการ' }
    ] } } },
  /* view: 'one' = แสดงทุกหัวข้อในหน้าเดียว (js/onepage.js)   sec = หัวข้อ { t: ชื่อ, d: คำอธิบาย, i: ไอคอน rule/eye/in/out/doc }   note = หมายเหตุ */
  { id: 'dis',  t: 'เงินช่วยเหลือภัยพิบัติ', i: 'storm', view: 'one', sec: [
      { t: 'ระเบียบ', d: 'หลักเกณฑ์การให้เงินช่วยเหลือ', i: 'rule' },
      { t: 'ตัวอย่าง', d: 'ตัวอย่างการกรอกเอกสาร ดูก่อนกรอกจริง', i: 'eye' },
      { t: 'ใบสำคัญรับเงิน', d: 'ดาวน์โหลดหรือพิมพ์ แล้วกรอกให้ครบถ้วน', i: 'in' },
      { t: 'ใบสำคัญจ่ายเงิน', d: 'ดาวน์โหลดหรือพิมพ์ แล้วกรอกให้ครบถ้วน', i: 'out' }
    ] },
  { id: 'fam',  t: 'เงินช่วยครอบครัวเจ้าหน้าที่ถึงแก่กรรม', i: 'heart', sub: ['ระเบียบ', 'ตัวอย่าง', 'ใบสำคัญรับเงิน', 'ใบสำคัญจ่ายเงิน'] },
  { id: 'ghb',  t: 'หนังสือรับรอง ธอส.', i: 'house', sub: ['ลิงก์'] },
  { id: 'pvd',  t: 'กองทุนสำรองเลี้ยงชีพ', i: 'fund', sub: ['ระเบียบ', 'การเปลี่ยนแปลงกองทุนฯ', 'การเปลี่ยนแปลงผู้รับผลประโยชน์'] },
  { id: 'cre',  t: 'ฌาปนกิจสงเคราะห์สภากาชาดไทย', i: 'hands', sub: ['ข้อบังคับ', 'หลักเกณฑ์', 'แบบฟอร์มใบสมัครสามัญ', 'แบบฟอร์มใบสมัครวิสามัญ', 'แบบฟอร์มใบยินยอม'] },
  { id: 'ipd',  t: 'หนังสือรับรองผู้ป่วยใน', i: 'bed' },
  { id: 'card', t: 'แจ้งทำบัตรใหม่ (ชำรุด/สูญหาย)', i: 'card' },
  { id: 'club', t: 'ชมรมภายในโรงพยาบาลสมเด็จฯ ณ ศรีราชา', i: 'club' },
  { id: 'sch',  t: 'ทุนสวัสดิการบุตร', i: 'gift', sub: ['ใบสมัครขอรับทุนการศึกษาบุตร'] },
  { g: 'ระบบ' },
  { id: 'admin', t: 'เข้าสู่ระบบผู้ดูแล', i: 'lock', act: true }
];

const ICONS = {
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  edu: '<path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  med: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M12 10v6M9 13h6M8 6V4h8v2"/>',
  storm: '<path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 18 9a3.5 3.5 0 0 1 0 7"/><path d="m12 13-2 4h4l-2 4"/>',
  heart: '<path d="M20 8c0 6-8 12-8 12S4 14 4 8a4 4 0 0 1 8-1 4 4 0 0 1 8 1z"/>',
  house: '<path d="M4 21V10l8-6 8 6v11z"/><path d="M9 21v-6h6v6"/>',
  fund: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5"/>',
  hands: '<path d="M12 21s-7-4.5-7-10V5l7-2 7 2v6c0 5.5-7 10-7 10z"/><path d="m9 12 2 2 4-4"/>',
  bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  club: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 20c0-2.5 1.5-4.5 4-4.5s3 1 3 3"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9s-1.5-5-4.5-5a2 2 0 0 0 0 4H12zM12 9s1.5-5 4.5-5a2 2 0 0 1 0 4H12z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};
const icon = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const CHEV = '<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>';

/* ---------- เครื่องมือกลาง ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MON = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const MS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const MAX_MB = 25;
const reduceMotionG = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('show'), 2600); }
function showModal(id) { $(id).classList.add('show'); }
function hideModal(id) { $(id).classList.remove('show'); }
document.addEventListener('click', e => {
  if (e.target.matches('[data-close]')) { const m = e.target.closest('.modal'); m.classList.remove('show'); if (m.id === 'mView') $('#vBody').innerHTML = ''; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.querySelectorAll('.modal.show').forEach(m => m.classList.remove('show')); $('#vBody').innerHTML = ''; } });

/* popup ยืนยัน: ask(หัวข้อ, ข้อความ, ชื่อปุ่มตกลง, แสดงปุ่มเดียว) -> Promise<true/false> */
function ask(t, b, y, only) {
  return new Promise(r => {
    $('#mT').textContent = t; $('#mB').textContent = b; $('#mYes').textContent = y || 'ตกลง'; $('#mNo').hidden = !!only;
    showModal('#modal');
    $('#mYes').onclick = () => { hideModal('#modal'); r(true); };
    $('#mNo').onclick = () => { hideModal('#modal'); r(false); };
  });
}

/* เรียกฟังก์ชันใน Code.gs (ผ่าน API ที่ตั้งไว้ใน js/config.js) แบบ Promise พร้อมหน้าจอโหลด (quiet = ไม่แสดงหน้าจอโหลด) */
function server(fn, ...args) { return serverX(false, fn, ...args); }
function serverQuiet(fn, ...args) { return serverX(true, fn, ...args); }
function serverX(quiet, fn, ...args) {
  if (!quiet) $('#loading').classList.add('show');
  return callApi(fn, args)
    .then(res => { $('#loading').classList.remove('show'); return res; })
    .catch(err => {
      $('#loading').classList.remove('show');
      const msg = (err && err.message) || String(err);
      if (/หมดเวลาโหมดผู้ดูแล/.test(msg)) setAdmin(null);
      ask('เกิดข้อผิดพลาด', msg, 'ปิด', true);
      throw err;
    });
}

/* อ่านไฟล์เป็น base64 เพื่อส่งขึ้น Google Drive */
function readFile(file) {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_MB * 1024 * 1024) { reject(new Error(`ไฟล์ใหญ่เกิน ${MAX_MB} MB — วิดีโอขนาดใหญ่แนะนำให้ใช้ลิงก์ YouTube หรือ Google Drive แทน`)); return; }
    const r = new FileReader();
    r.onload = () => resolve({ name: file.name, mimeType: file.type || 'application/octet-stream', data: String(r.result).split(',')[1] });
    r.onerror = () => reject(new Error('อ่านไฟล์ไม่สำเร็จ'));
    r.readAsDataURL(file);
  });
}

/* ลิงก์แสดงผลไฟล์จาก Google Drive / YouTube */
const MEDIA = {
  thumb: id => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1280`,
  preview: id => `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`,
  view: id => `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`,
  ytId: u => { const m = String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; },
  driveId: u => { const m = String(u).match(/\/d\/([\w-]{20,})/) || String(u).match(/[?&]id=([\w-]{20,})/); return m ? m[1] : ''; },
  embed(u) { const y = this.ytId(u); if (y) return `https://www.youtube.com/embed/${y}`; const d = this.driveId(u); if (d) return this.preview(d); return u; },
  linkThumb(u) { const y = this.ytId(u); if (y) return `https://img.youtube.com/vi/${y}/hqdefault.jpg`; const d = this.driveId(u); if (d) return this.thumb(d); return ''; }
};


/* ---------- แสดงข้อผิดพลาดบนหน้าจอ (ช่วยตรวจหาปัญหา) ---------- */
function showErr(where, err) {
  const box = document.getElementById('sysErr'); if (!box) return;
  box.hidden = false;
  box.insertAdjacentHTML('beforeend', `<div>⚠ ${esc(where)}: ${esc((err && (err.message || err)) || err)}</div>`);
  try { console.error(where, err); } catch (e) {}
}
window.addEventListener('error', e => showErr('สคริปต์', e.message + (e.lineno ? ' (บรรทัด ' + e.lineno + ')' : '')));

/* ---------- วันที่ ---------- */
const NOW = new Date();
const ymd = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const TODAY = ymd(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
const thShort = s => { const d = new Date(s + 'T00:00:00'); return `${d.getDate()} ${MS[d.getMonth()]} ${d.getFullYear() + 543}`; };

/* ---------- ผู้ดูแลระบบ ---------- */
let ADMIN = null;   // {token, code}
try { ADMIN = JSON.parse(sessionStorage.getItem('welfareAdmin')) || null; } catch (e) {}
const ROLE_HOOKS = [];   // แต่ละหน้าลงทะเบียนฟังก์ชันวาดใหม่เมื่อเปลี่ยนสิทธิ์
function setAdmin(a) {
  ADMIN = a;
  try { a ? sessionStorage.setItem('welfareAdmin', JSON.stringify(a)) : sessionStorage.removeItem('welfareAdmin'); } catch (e) {}
  $('#adminbar').hidden = !a; $('#admCode').textContent = a ? a.code : '';
  $('#uname').textContent = a ? 'ผู้ดูแลระบบ' : 'บุคลากร';
  $('#urole').textContent = a ? 'กดเพื่อออกจากโหมดผู้ดูแล' : 'เข้าสู่ระบบผู้ดูแล';
  $('#av').textContent = a ? 'ผด' : 'บุ'; $('#av').style.background = a ? 'var(--red)' : 'var(--org)';
  renderNav(); ROLE_HOOKS.forEach(f => f());
}
function openLogin() { $('#admIn').value = ''; $('#admErr').textContent = ''; showModal('#mLogin'); setTimeout(() => $('#admIn').focus(), 50); }
async function doLogin() {
  const v = $('#admIn').value;
  if (!/^\d{7}$/.test(v)) { $('#admErr').textContent = 'กรุณากรอกเลขประจำตัวให้ครบ 7 หลัก'; return; }
  $('#loading').classList.add('show');
  try { const r = await callApi('adminLogin', [v]); hideModal('#mLogin'); setAdmin(r); toast('เข้าสู่โหมดผู้ดูแลระบบแล้ว'); }
  catch (err) { $('#admErr').textContent = (err && err.message) || 'เข้าสู่ระบบไม่สำเร็จ'; }
  finally { $('#loading').classList.remove('show'); }
}
async function doLogout() {
  if (!await ask('ออกจากโหมดผู้ดูแล?', 'จะกลับไปเป็นมุมมองของบุคลากรทั่วไป', 'ออกจากโหมดผู้ดูแล')) return;
  const t = ADMIN && ADMIN.token; setAdmin(null); toast('ออกจากโหมดผู้ดูแลแล้ว');
  if (t) callApi('adminLogout', [t]).catch(() => {});
}
$('#admIn').addEventListener('input', e => e.target.value = e.target.value.replace(/\D/g, '').slice(0, 7));
$('#admIn').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
$('#admGo').onclick = doLogin;
$('#userBtn').onclick = () => ADMIN ? doLogout() : openLogin();
$('#logoutBtn').onclick = doLogout;

/* ---------- เมนูซ้าย + เปลี่ยนหน้า ---------- */
const VIEW_HOOKS = {};        // VIEW_HOOKS.edu = () => {...} เรียกเมื่อเปิดหน้านั้น
let CUR = { id: 'home', s: null };
const OPEN = new Set();
const menuById = id => MENUS.find(m => m.id === id);

function renderNav() {
  $('#nav').innerHTML = MENUS.map(m => {
    if (m.g) return `<div class="mg">${esc(m.g)}</div>`;
    if (m.hide) return '';
    const on = (CUR.id === m.id || (menuById(CUR.id) || {}).parent === m.id) && (!m.sub || CUR.s === null), op = OPEN.has(m.id);
    const label = m.act && ADMIN ? 'ออกจากโหมดผู้ดูแล' : m.t;
    let h = `<button class="mi${on ? ' on' : ''}${op ? ' open' : ''}" data-m="${m.id}"${m.sub ? ` aria-expanded="${op}"` : ''}>${icon(m.i)}<span>${esc(label)}</span>${m.sub ? CHEV : ''}</button>`;
    if (m.sub && op) h += `<div class="msub">${m.sub.map((s, i) => `<button data-m="${m.id}" data-s="${i}" class="${CUR.id === m.id && CUR.s === i ? 'on' : ''}">${esc(s)}</button>`).join('')}</div>`;
    return h;
  }).join('');
}
$('#nav').addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  const m = menuById(b.dataset.m);
  if (m.act) { ADMIN ? doLogout() : openLogin(); return; }
  if (m.sub && b.dataset.s === undefined) { OPEN.has(m.id) ? OPEN.delete(m.id) : OPEN.add(m.id); renderNav(); return; }
  go(m.id, b.dataset.s === undefined ? null : +b.dataset.s);
});

function go(id, s = null) {
  const m = menuById(id); if (!m) return;
  if (m.sub && s === null && m.sub.length === 1) s = 0;
  if (m.sub && s === null && m.defaultSub !== undefined) s = m.defaultSub;
  CUR = { id, s }; if (m.sub) OPEN.add(id);
  const view = (m.subView && s !== null && m.subView[s]) || m.view || 'docs';
  document.querySelectorAll('main > section.view').forEach(v => v.hidden = v.id !== 'view-' + view);
  renderNav(); renderTop(); closeSb(); window.scrollTo(0, 0);
  if (VIEW_HOOKS[view]) VIEW_HOOKS[view](m, s);
}
/* ปุ่มลัดที่มี data-go="รหัสเมนู" (และ data-sub="ลำดับหัวข้อย่อย" ถ้ามี) */
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go, g.dataset.sub === undefined ? null : +g.dataset.sub); });

/* ---------- ค้นหาเมนู ---------- */
const IDX = MENUS.filter(m => m.t && !m.act && !m.hide).flatMap(m => [{ m, s: null, l: m.t, p: '' }, ...(m.sub || []).map((x, i) => ({ m, s: i, l: x, p: m.t })), ...(m.sec || []).map(x => ({ m, s: null, l: x.t, p: m.t }))]);
$('#q').addEventListener('input', e => {
  const v = e.target.value.trim(), ul = $('#qres');
  if (!v) { ul.hidden = true; return; }
  const r = IDX.filter(x => x.l.includes(v) || x.p.includes(v)).slice(0, 12);
  ul.innerHTML = r.length ? r.map(x => `<li data-i="${IDX.indexOf(x)}">${esc(x.l)}${x.p ? `<small>${esc(x.p)}</small>` : ''}</li>`).join('') : '<li style="cursor:default;color:var(--mute)">ไม่พบเมนู</li>';
  ul.hidden = false;
});
$('#qres').addEventListener('mousedown', e => { const li = e.target.closest('li[data-i]'); if (!li) return; const x = IDX[+li.dataset.i]; go(x.m.id, x.s); $('#q').value = ''; $('#qres').hidden = true; });
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { const li = $('#qres li[data-i]'); if (li) { const x = IDX[+li.dataset.i]; go(x.m.id, x.s); $('#q').value = ''; $('#qres').hidden = true; } } });
$('#q').addEventListener('blur', () => setTimeout(() => $('#qres').hidden = true, 150));

/* ---------- ดูไฟล์ขนาดเต็ม (รูป / วิดีโอ / PDF) ---------- */
function viewMedia(title, html, openUrl) {
  $('#vTitle').textContent = title; $('#vBody').innerHTML = html;
  $('#vOpen').hidden = !openUrl; if (openUrl) $('#vOpen').href = openUrl;
  showModal('#mView');
}
$('#mView').addEventListener('click', e => { if (e.target === $('#mView')) { hideModal('#mView'); $('#vBody').innerHTML = ''; } });

/* ---------- เมนูบนมือถือ ---------- */
/* ---------- เมนูสวัสดิการทั้งหมด (แถบเลื่อนจากซ้าย) ---------- */
function openSb() { $('#sb').classList.add('open'); $('#scrim').classList.add('show'); document.body.classList.add('noscroll'); }
function closeSb() { $('#sb').classList.remove('open'); $('#scrim').classList.remove('show'); document.body.classList.remove('noscroll'); }
$('#hamb').onclick = openSb;
$('#scrim').onclick = closeSb;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSb(); });

/* จอคอมพิวเตอร์ (กว้าง 1100 พิกเซลขึ้นไป): เมนูแสดงคู่กับหน้าเว็บด้านซ้ายตลอด (ดู "แถบเมนูซ้ายแบบติดหน้าเว็บ" ใน css/style.css)
 * จอเล็กกว่านั้น: เมนูเป็นแถบเลื่อน เปิดจากปุ่ม ☰ หรือ "สวัสดิการทั้งหมด" */
const DOCK = window.matchMedia('(min-width:1100px)');   // ต้องตรงกับค่าใน css/style.css
function showDock(on) {
  document.body.classList.toggle('sbhide', !on);
  window.dispatchEvent(new Event('resize'));   // ให้แถบประชาสัมพันธ์คำนวณความกว้างใหม่
}
DOCK.addEventListener('change', closeSb);
$('#sbClose').onclick = () => DOCK.matches ? showDock(false) : closeSb();
$('#allBtn').onclick = () => DOCK.matches ? showDock(document.body.classList.contains('sbhide')) : openSb();

/* ---------- เมนูด้านบน: ไฮไลต์หน้าที่เปิดอยู่ ---------- */
function renderTop() {
  document.querySelectorAll('.tnav [data-top]').forEach(b => {
    const k = b.dataset.top;
    const on = k === 'home' ? CUR.id === 'home' : k === 'edu' ? /^edu/.test(CUR.id) : (CUR.id !== 'home' && !/^edu/.test(CUR.id));
    b.classList.toggle('on', on);
  });
}
/* ปุ่มที่มี data-scroll="#id": กลับหน้าแรก (ถ้าอยู่หน้าอื่น) แล้วเลื่อนไปยังส่วนนั้น */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-scroll]'); if (!b) return;
  const target = b.dataset.scroll;
  if (target !== '#contact' && CUR.id !== 'home') go('home');   // ส่วนท้าย (#contact) มีทุกหน้า ไม่ต้องกลับหน้าแรก
  setTimeout(() => { const el = document.querySelector(target); if (el) el.scrollIntoView({ behavior: reduceMotionG() ? 'auto' : 'smooth', block: 'start' }); if (target === '#find') { const f = $('#fq'); if (f) f.focus({ preventScroll: true }); } }, 60);
});

$('#todayChip').textContent = `${NOW.getDate()} ${MON[NOW.getMonth()]} ${NOW.getFullYear() + 543}`;



/* =====================================================================
 *  หน้าแรก: ประชาสัมพันธ์ 4 ช่อง + ปฏิทินวันหยุดนักขัตฤกษ์
 * ===================================================================== */
try {
const PR_MAX = 20;   // จำนวนช่องประชาสัมพันธ์สูงสุด (ต้องตรงกับ PR_MAX ใน Code.gs)
let PR = [null, null, null, null], EV = [], BANNER = null, loaded = false;

/* ---------- ประชาสัมพันธ์ ---------- */
const TYPE_TH = { img: 'รูปภาพ', vid: 'วิดีโอ', pdf: 'PDF' };
const PDF_ICON = '<div class="pdfthumb"><svg width="86" height="104" viewBox="0 0 86 104"><path d="M6 2h52l22 22v76a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#d9dce2" stroke-width="2"/><path d="M58 2v22h22" fill="#f1f2f5" stroke="#d9dce2" stroke-width="2"/><rect x="12" y="62" width="44" height="22" rx="4" fill="#d71920"/><text x="34" y="78" text-anchor="middle" font-family="Sarabun,Arial" font-size="14" font-weight="700" fill="#fff">PDF</text><path d="M14 30h34M14 40h50M14 50h42" stroke="#e1e3e8" stroke-width="4" stroke-linecap="round"/></svg></div>';
const PLAY = '<span class="play"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span>';

function thumbOf(p) { return p.fileId ? MEDIA.thumb(p.fileId) : (MEDIA.linkThumb(p.link) || (p.type === 'img' ? p.link : '')); }

/* ---------- สไลด์ประชาสัมพันธ์ (เลื่อนอัตโนมัติ) ---------- */
let slideIdx = 0, slideTimer = null, slidePaused = false;
const SLIDE_MS = 6000;
const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function mediaHTML(p, alt) {
  const th = thumbOf(p), fb = p.type === 'pdf' ? PDF_ICON : '';
  return (th ? `<img src="${esc(th)}" alt="${esc(alt || p.title)}" loading="lazy" onerror="this.outerHTML=this.dataset.fb||''" data-fb="${esc(fb)}">` : fb) + (p.type === 'vid' ? PLAY : '');
}

/* ---------- การ์ดประชาสัมพันธ์ (แบบการ์ดเรียงแถว เลื่อนอัตโนมัติ) ---------- */
const ARW_L = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m15 6-6 6 6 6"/></svg>';
const ARW_R = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 6 6 6-6 6"/></svg>';
function prCard(p) {
  const sub = [p.desc, p.date ? thShort(p.date) : ''].filter(Boolean).join(' · ');
  return `<article class="pcard" data-pr-view="${p.i}" role="button" tabindex="0" aria-label="ดู ${esc(p.title)}">
    <div class="ph ${esc(p.type)}">${mediaHTML(p)}${p.type !== 'img' ? `<span class="ptype">${TYPE_TH[p.type] || ''}</span>` : ''}</div>
    <h3>${esc(p.title)}</h3><p>${esc(sub)}</p></article>`;
}
function renderPR() {
  const box = $('#pr'); if (!box) return;
  clearInterval(slideTimer);
  if (!loaded) { box.innerHTML = '<div class="carousel"><div class="track">' + [1, 2, 3, 4].map(() => '<article class="pcard"><div class="ph skel"></div><h3 class="skel" style="height:16px;border-radius:6px"></h3></article>').join('') + '</div></div>'; return; }
  const items = PR.map((p, i) => p ? Object.assign({ i }, p) : null).filter(Boolean);
  /* วนไม่รู้จบ: มี 2 ชิ้นขึ้นไป จะทำสำเนา 3 ชุดต่อกัน แล้วกระโดดกลับชุดกลางแบบมองไม่เห็นรอยต่อ */
  PR_N = items.length; PR_LOOP = PR_N >= 2;
  const list = PR_LOOP ? [...items, ...items, ...items] : items;
  let h = items.length
    ? `<div class="carousel${PR_LOOP ? ' loopc' : ''}" id="prCar"><button class="arw l" data-arw="-1" aria-label="ก่อนหน้า">${ARW_L}</button><div class="track${PR_LOOP ? ' loop' : ''}" id="prTrack">${list.map(prCard).join('')}</div><button class="arw r" data-arw="1" aria-label="ถัดไป">${ARW_R}</button>
       ${PR_LOOP ? `<div class="pdots">${items.map((p, k) => `<button data-dot="${k}" aria-label="ประชาสัมพันธ์ที่ ${k + 1}"><i></i></button>`).join('')}</div>` : ''}</div>`
    : (ADMIN ? '' : '<div class="pempty">ยังไม่มีประชาสัมพันธ์ในขณะนี้</div>');
  if (ADMIN) {
    const used = PR.filter(Boolean).length;
    h += `<div class="prman"><div class="prman-h">จัดการประชาสัมพันธ์ (${used} รายการ จาก ${PR.length} ช่อง · สูงสุด ${PR_MAX}) <span>— เฉพาะผู้ดูแลระบบ</span></div><div class="prman-g">${PR.map((p, i) => p
      ? `<div class="pm card"><div class="pm-th ${esc(p.type)}">${mediaHTML(p)}</div><div class="pm-b"><small>ช่องที่ ${i + 1} · ${TYPE_TH[p.type] || ''}</small><b>${esc(p.title)}</b><span><button class="btn sm" data-pr-edit="${i}">แก้ไข</button><button class="btn sm del" data-pr-del="${i}">ลบ</button></span></div></div>`
      : `<div class="pm card pm-empty"><small>ช่องที่ ${i + 1} ว่าง</small><button class="btn pri sm" data-pr-edit="${i}">+ เพิ่มประชาสัมพันธ์</button></div>`).join('')}${PR.length < PR_MAX ? `<button class="pm card pm-new" data-pr-edit="${PR.length}" type="button"><span>+</span><b>เพิ่มช่องประชาสัมพันธ์</b><small>ช่องที่ ${PR.length + 1}</small></button>` : ''}</div></div>`;
  }
  box.innerHTML = h;
  const tr = $('#prTrack'); if (!tr) return;
  const car = $('#prCar');
  const upd = () => { const over = PR_LOOP || tr.scrollWidth > tr.clientWidth + 4; document.querySelectorAll('#pr .arw').forEach(b => b.hidden = !over); };
  upd(); setTimeout(upd, 400);
  if (PR_LOOP) { prJump(prSetW()); requestAnimationFrame(() => prJump(prSetW())); prDots(); }
  tr.addEventListener('scroll', () => { clearTimeout(prScrollT); prScrollT = setTimeout(prNormalize, 120); prDots(); }, { passive: true });
  const pause = on => { slidePaused = on; car && car.classList.toggle('paused', on); };
  tr.addEventListener('mouseover', e => { if (e.target.closest('.pcard')) pause(true); }); tr.addEventListener('mouseleave', () => pause(false));
  window.addEventListener('blur', () => pause(false));
  tr.addEventListener('touchstart', () => pause(true), { passive: true }); tr.addEventListener('touchend', () => setTimeout(() => pause(false), 2500));
  if (!reduceMotion()) slideTimer = setInterval(() => { if (!slidePaused && !document.hidden && !$('#mView').classList.contains('show')) moveTrack(1, true); }, PR_AUTO_MS);
  else car && car.classList.add('paused');
}
var PR_AUTO_MS = 4000;          // เลื่อนอัตโนมัติทุก ๆ กี่มิลลิวินาที (หยุดเฉพาะตอนชี้เมาส์ค้างบนการ์ด / แตะบนมือถือ)
var PR_N = 0, PR_LOOP = false, prScrollT = null;
const prStep = () => { const tr = $('#prTrack'), c = tr && tr.querySelector('.pcard'); return c ? c.offsetWidth + parseFloat(getComputedStyle(tr).columnGap || 18) : 0; };
const prSetW = () => PR_N * prStep();
function prJump(x) { const tr = $('#prTrack'); if (!tr) return; tr.style.scrollSnapType = 'none'; tr.style.scrollBehavior = 'auto'; tr.scrollLeft = x; requestAnimationFrame(() => { tr.style.scrollSnapType = ''; tr.style.scrollBehavior = ''; }); }
function prNormalize() {
  if (!PR_LOOP) return; const tr = $('#prTrack'); if (!tr) return;
  const W = prSetW(); if (!W) return;
  if (tr.scrollLeft >= 2 * W - prStep() / 2) prJump(tr.scrollLeft - W);
  else if (tr.scrollLeft < W - prStep() / 2) prJump(tr.scrollLeft + W);
}
function prDots() {
  if (!PR_LOOP) return; const tr = $('#prTrack'), st = prStep(); if (!tr || !st) return;
  const k = ((Math.round(tr.scrollLeft / st) % PR_N) + PR_N) % PR_N;
  document.querySelectorAll('#pr .pdots button').forEach((b, i) => { const on = i === k; if (on && !b.classList.contains('on')) { b.classList.remove('on'); void b.offsetWidth; } b.classList.toggle('on', on); });
}
function moveTrack(dir, loop) {
  const tr = $('#prTrack'); if (!tr) return;
  const st = prStep(); if (!st) return;
  if (PR_LOOP) { prNormalize(); tr.scrollBy({ left: dir * st, behavior: 'smooth' }); return; }
  if (dir > 0 && tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4) { tr.scrollTo({ left: 0, behavior: 'smooth' }); return; }
  if (dir < 0 && tr.scrollLeft <= 2) { tr.scrollTo({ left: tr.scrollWidth, behavior: 'smooth' }); return; }
  tr.scrollBy({ left: dir * st, behavior: 'smooth' });
}
$('#pr').addEventListener('click', e => {
  const a = e.target.closest('[data-arw]'); if (a) { moveTrack(Number(a.dataset.arw)); return; }
  const d = e.target.closest('[data-dot]'); if (d) { const tr = $('#prTrack'); tr.scrollTo({ left: prSetW() + Number(d.dataset.dot) * prStep(), behavior: 'smooth' }); }
});
window.addEventListener('resize', () => { const tr = $('#prTrack'); if (!tr) return; document.querySelectorAll('#pr .arw').forEach(b => b.hidden = !(PR_LOOP || tr.scrollWidth > tr.clientWidth + 4)); if (PR_LOOP) prJump(prSetW() + (Math.round(tr.scrollLeft / prStep()) % PR_N) * prStep()); });

/* ดูทั้งหมด */
$('#prAll').onclick = () => {
  const items = PR.map((p, i) => p ? Object.assign({ i }, p) : null).filter(Boolean);
  if (!items.length) { toast('ยังไม่มีประชาสัมพันธ์'); return; }
  viewMedia('ประชาสัมพันธ์ทั้งหมด', `<div class="allgrid">${items.map(prCard).join('')}</div>`, '');
};
$('#vBody').addEventListener('click', e => { const c = e.target.closest('[data-pr-view]'); if (c) { e.stopPropagation(); viewPR(PR[+c.dataset.prView]); } });

function viewPR(p) {
  const open = p.fileId ? MEDIA.view(p.fileId) : p.link;
  let h;
  if (p.type === 'img') h = `<img src="${esc(p.fileId ? MEDIA.thumb(p.fileId).replace('w1280', 'w2400') : p.link)}" alt="${esc(p.title)}">`;
  else h = `<iframe src="${esc(p.fileId ? MEDIA.preview(p.fileId) : MEDIA.embed(p.link))}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  viewMedia(p.title, h, open);
}

$('#pr').addEventListener('click', async e => {
  const v = e.target.closest('[data-pr-view]'), ed = e.target.closest('[data-pr-edit]'), dl = e.target.closest('[data-pr-del]');
  if (ed) { editPR(+ed.dataset.prEdit); return; }
  if (dl) {
    const i = +dl.dataset.prDel;
    if (!await ask(`ลบประชาสัมพันธ์ช่องที่ ${i + 1}?`, 'ไฟล์จะถูกย้ายไปถังขยะใน Google Drive และช่องนี้จะว่าง', 'ลบ')) return;
    try { PR = await server('deletePR', ADMIN.token, i + 1); renderPR(); toast('ลบแล้ว'); } catch (err) {}
    return;
  }
  if (v) viewPR(PR[+v.dataset.prView]);
});
$('#pr').addEventListener('keydown', e => { const v = e.target.closest('[data-pr-view]'); if (v && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); viewPR(PR[+v.dataset.prView]); } });

let slot = -1;
const srcMode = () => document.querySelector('input[name="prSrc"]:checked').value;
document.querySelectorAll('input[name="prSrc"]').forEach(r => r.onchange = () => { $('#prFileBox').hidden = srcMode() !== 'file'; $('#prLinkBox').hidden = srcMode() !== 'link'; });
function editPR(i) {
  slot = i; const p = PR[i];
  $('#prTitle').textContent = (p ? 'แก้ไข' : 'เพิ่ม') + `ประชาสัมพันธ์ ช่องที่ ${i + 1}`;
  $('#prT').value = p ? p.title : ''; $('#prD').value = p ? p.desc : ''; $('#prDate').value = p ? p.date : TODAY;
  $('#prF').value = ''; $('#prL').value = p && p.link ? p.link : ''; $('#prLT').value = p ? p.type : 'vid'; $('#prErr').textContent = '';
  const isLink = !!(p && p.link);
  document.querySelector(`input[name="prSrc"][value="${isLink ? 'link' : 'file'}"]`).checked = true;
  $('#prFileBox').hidden = isLink; $('#prLinkBox').hidden = !isLink;
  $('#prFileNow').textContent = p ? `ปัจจุบัน: ${TYPE_TH[p.type]} — ${p.fileId ? 'เลือกไฟล์ใหม่ถ้าต้องการเปลี่ยน (ไม่เลือก = ใช้ไฟล์เดิม)' : 'จากลิงก์'}` : `รองรับ JPG, PNG, MP4, PDF ไม่เกิน ${MAX_MB} MB`;
  showModal('#mPR');
}
$('#prSave').onclick = async () => {
  const t = $('#prT').value.trim(), old = PR[slot];
  if (!t) { $('#prErr').textContent = 'กรุณากรอกหัวข้อ'; return; }
  const meta = { title: t, desc: $('#prD').value.trim(), date: $('#prDate').value || TODAY, type: old ? old.type : '', link: '' };
  let file = null;
  if (srcMode() === 'file') {
    const f = $('#prF').files[0];
    if (!f && !(old && old.fileId)) { $('#prErr').textContent = 'กรุณาเลือกไฟล์รูปภาพ วิดีโอ หรือ PDF'; return; }
    if (f) {
      const ty = f.type.startsWith('image/') ? 'img' : f.type.startsWith('video/') ? 'vid' : f.type === 'application/pdf' ? 'pdf' : '';
      if (!ty) { $('#prErr').textContent = 'รองรับเฉพาะรูปภาพ วิดีโอ หรือ PDF'; return; }
      meta.type = ty;
      try { file = await readFile(f); } catch (err) { $('#prErr').textContent = err.message; return; }
    }
  } else {
    meta.link = $('#prL').value.trim(); meta.type = $('#prLT').value;
    if (!/^https?:\/\//.test(meta.link)) { $('#prErr').textContent = 'กรุณาวางลิงก์ที่ขึ้นต้นด้วย https://'; return; }
  }
  try { PR = await server('savePR', ADMIN.token, slot + 1, meta, file); hideModal('#mPR'); renderPR(); toast('บันทึกประชาสัมพันธ์แล้ว'); } catch (err) {}
};

/* ---------- ปฏิทินวันหยุดนักขัตฤกษ์ ---------- */
const CAT = { hol: ['วันหยุดนักขัตฤกษ์', '#8e6d2f', '#fbf3e2'], sub: ['วันหยุดชดเชย / พิเศษ', '#1e6b52', '#e3f5ef'] };
const cat = c => CAT[c] || CAT.hol;
$('#legend').innerHTML = `<span><i style="background:#1f4a3d;box-shadow:0 0 0 2px #cfe8dc"></i>วันนี้</span>` + Object.values(CAT).map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join('') + `<span><i style="background:#9fdcbc"></i>มีรายละเอียดเพิ่มเติม</span>`;
$('#evC').innerHTML = Object.entries(CAT).map(([k, [n]]) => `<option value="${k}">${n}</option>`).join('');
let vy = NOW.getFullYear(), vm = NOW.getMonth(), selD = null, editEv = null;

function renderCal() {
  $('#mTitle').textContent = `${MON[vm]} ${vy + 543}`;
  const first = new Date(vy, vm, 1).getDay(), n = new Date(vy, vm + 1, 0).getDate();
  let h = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map(w => `<div class="wd">${w}</div>`).join('');
  for (let i = 0; i < first; i++) h += '<div></div>';
  for (let d = 1; d <= n; d++) {
    const k = ymd(vy, vm, d), es = EV.filter(e => e.d === k), cls = ['day'];
    if ((first + d - 1) % 7 === 0) cls.push('sun');
    if (es.length) cls.push(es.some(e => e.c === 'hol') ? 'hol' : 'subd');
    if (es.some(e => e.x) && k !== TODAY) cls.push('xd');
    if (k === TODAY) cls.push('today');
    if (k === selD) cls.push('sel');
    const tip = es.map(e => e.t).join(' / ');
    h += `<button class="${cls.join(' ')}" data-d="${k}" title="${esc(tip)}" aria-label="${d} ${MON[vm]}${tip ? ' ' + esc(tip) : ''}"><span>${d}</span>${k === TODAY && es.length ? `<div class="dots"><i style="background:${cat(es[0].c)[1]}"></i></div>` : ''}</button>`;
  }
  $('#cal').innerHTML = h;
  const monthHol = EV.filter(e => e.d.startsWith(ymd(vy, vm, 1).slice(0, 7)));
  $('#monthCount').textContent = monthHol.length ? `เดือนนี้มีวันหยุด ${monthHol.length} วัน` : 'เดือนนี้ไม่มีวันหยุดนักขัตฤกษ์';
}
function renderEv() {
  let list, title;
  if (selD) { list = EV.filter(e => e.d === selD); const d = new Date(selD + 'T00:00:00'); title = `วันที่ ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear() + 543}`; }
  else { list = EV.filter(e => e.d >= TODAY).sort((a, b) => a.d.localeCompare(b.d)).slice(0, 6); title = 'วันหยุดที่จะถึง'; }
  $('#evTitle').textContent = title; $('#evAll').hidden = !selD; $('#evAdd').hidden = !ADMIN;
  const WD = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
  $('#evList').innerHTML = list.length ? list.map(e => {
    const d = new Date(e.d + 'T00:00:00'); let [n, c, bg] = cat(e.c); if (e.x) { c = '#1f8a5b'; bg = '#d6f2e3'; }
    const days = Math.round((d - new Date(TODAY + 'T00:00:00')) / 864e5);
    const when = days === 0 ? 'วันนี้' : days === 1 ? 'พรุ่งนี้' : days > 0 ? `อีก ${days} วัน` : '';
    return `<div class="ev${e.x ? ' hasx' : ''}"><div class="dbadge" style="background:${bg};color:${c}"><b>${d.getDate()}</b><small>${MS[d.getMonth()]}</small></div><div class="t"><b>${esc(e.t)}</b><small>วัน${WD[d.getDay()]}${when ? ' · ' + when : ''}</small>${e.x ? `<span class="dt">${esc(e.x)}</span>` : ''}</div>${ADMIN ? `<div class="x"><button class="ib" data-ev-ed="${esc(e.id)}" aria-label="แก้ไข" title="แก้ไข"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button><button class="ib del" data-ev-del="${esc(e.id)}" aria-label="ลบ" title="ลบ"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></div>` : ''}</div>`;
  }).join('') : `<div class="evnone">${loaded ? (selD ? 'วันนี้ไม่ใช่วันหยุดนักขัตฤกษ์' : 'ยังไม่มีข้อมูลวันหยุด') : 'กำลังโหลด...'}</div>`;
}
$('#prevM').onclick = () => { vm--; if (vm < 0) { vm = 11; vy--; } renderCal(); };
$('#nextM').onclick = () => { vm++; if (vm > 11) { vm = 0; vy++; } renderCal(); };
$('#cal').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; selD = selD === b.dataset.d ? null : b.dataset.d; renderCal(); renderEv(); });
$('#evAll').onclick = () => { selD = null; renderCal(); renderEv(); };
function openEv(ev) {
  editEv = ev; $('#evMTitle').textContent = ev ? 'แก้ไขวันหยุด' : 'เพิ่มวันหยุด';
  $('#evD').value = ev ? ev.d : (selD || TODAY); $('#evT').value = ev ? ev.t : ''; $('#evC').value = ev ? ev.c : 'hol'; if ($('#evX')) $('#evX').value = ev ? (ev.x || '') : ''; $('#evErr').textContent = '';
  showModal('#mEv');
}
$('#evAdd').onclick = () => openEv(null);
$('#evList').addEventListener('click', async e => {
  const ed = e.target.closest('[data-ev-ed]'), dl = e.target.closest('[data-ev-del]');
  if (ed) openEv(EV.find(x => x.id === ed.dataset.evEd));
  if (dl && await ask('ลบวันหยุดนี้?', 'วันหยุดนี้จะถูกลบออกจากปฏิทิน', 'ลบ')) {
    try { EV = await server('deleteHoliday', ADMIN.token, dl.dataset.evDel); renderCal(); renderEv(); toast('ลบแล้ว'); } catch (err) {}
  }
});
$('#evSave').onclick = async () => {
  const d = $('#evD').value, t = $('#evT').value.trim();
  if (!d || !t) { $('#evErr').textContent = 'กรุณากรอกวันที่และชื่อวันหยุด'; return; }
  try {
    EV = await server('saveHoliday', ADMIN.token, { id: editEv ? editEv.id : '', d, t, c: $('#evC').value, x: $('#evX') ? $('#evX').value.trim() : '' }); hideModal('#mEv');
    const dt = new Date(d + 'T00:00:00'); vy = dt.getFullYear(); vm = dt.getMonth(); renderCal(); renderEv(); toast('บันทึกวันหยุดแล้ว');
  } catch (err) {}
};


/* ---------- แบนเนอร์หน้าแรก ---------- */
const PEN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>';
const BIN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';
function bannerSrc(b) { return b.fileId ? MEDIA.thumb(b.fileId).replace('w1280', 'w2400') : (MEDIA.driveId(b.link) ? MEDIA.thumb(MEDIA.driveId(b.link)).replace('w1280', 'w2400') : b.link); }
function renderBanner() {
  const bg = $('#heroBg'), adm = $('#bannerAdm'); if (!bg) return;
  bg.style.backgroundImage = BANNER ? `url("${bannerSrc(BANNER).replace(/"/g, '%22')}")` : '';
  adm.hidden = !ADMIN;
  adm.innerHTML = ADMIN ? (BANNER
    ? `<button class="btn sm" id="bnEdit">${PEN} เปลี่ยนรูปแบนเนอร์</button><button class="btn sm del" id="bnDel">${BIN} ลบ (ใช้รูปเริ่มต้น)</button>`
    : `<button class="btn sm" id="bnEdit">${PEN} เปลี่ยนรูปแบนเนอร์</button>`) : '';
}
const bnSrc = () => document.querySelector('input[name="bnSrc"]:checked').value;
document.querySelectorAll('input[name="bnSrc"]').forEach(r => r.onchange = () => { $('#bnFileBox').hidden = bnSrc() !== 'file'; $('#bnLinkBox').hidden = bnSrc() !== 'link'; });
$('#bnF').addEventListener('change', () => { const f = $('#bnF').files[0], pv = $('#bnPrev'); if (f && f.type.startsWith('image/')) { pv.src = URL.createObjectURL(f); pv.style.display = 'block'; } else pv.style.display = 'none'; });
$('#bannerAdm').addEventListener('click', async e => {
  if (e.target.closest('#bnEdit')) {
    $('#bnTitle').textContent = 'เปลี่ยนรูปแบนเนอร์';
    $('#bnF').value = ''; $('#bnL').value = BANNER && BANNER.link ? BANNER.link : ''; $('#bnAlt').value = BANNER ? BANNER.title : ''; $('#bnErr').textContent = ''; $('#bnPrev').style.display = 'none';
    showModal('#mBanner');
  }
  if (e.target.closest('#bnDel') && await ask('ลบแบนเนอร์?', 'หน้าแรกจะกลับไปใช้รูปโรงพยาบาลเริ่มต้น และไฟล์รูปจะถูกย้ายไปถังขยะใน Google Drive', 'ลบ')) {
    try { BANNER = await server('deleteBanner', ADMIN.token); renderBanner(); toast('ลบแบนเนอร์แล้ว'); } catch (err) {}
  }
});
$('#bnSave').onclick = async () => {
  let file = null, link = '';
  if (bnSrc() === 'file') {
    const f = $('#bnF').files[0];
    if (!f) { $('#bnErr').textContent = 'กรุณาเลือกไฟล์รูปแบนเนอร์'; return; }
    if (!f.type.startsWith('image/')) { $('#bnErr').textContent = 'แบนเนอร์ต้องเป็นไฟล์รูปภาพ (JPG / PNG)'; return; }
    try { file = await readFile(f); } catch (err) { $('#bnErr').textContent = err.message; return; }
  } else {
    link = $('#bnL').value.trim();
    if (!/^https?:\/\//.test(link)) { $('#bnErr').textContent = 'กรุณาวางลิงก์ที่ขึ้นต้นด้วย https://'; return; }
  }
  try { BANNER = await server('saveBanner', ADMIN.token, file, link, $('#bnAlt').value.trim()); hideModal('#mBanner'); renderBanner(); toast('บันทึกแบนเนอร์แล้ว'); } catch (err) {}
};

/* ---------- หัวข้อ Welfare and benefits: ตัวอักษรปรากฏทีละตัว แล้วตามด้วยภาษาไทย ---------- */
let heroTimer = null;
function playHero() {
  const el = document.getElementById('wab'), th = document.getElementById('thsub'); if (!el) return;
  const TEXT = 'Welfare and benefits';
  clearTimeout(heroTimer); th.classList.remove('show');
  let n = 0;
  el.innerHTML = TEXT.split(' ').map((w, wi) => `<span class="wd${wi === 2 ? ' last' : ''}">` + w.split('').map(ch => `<span class="ch" style="--i:${n++}">${ch}</span>`).join('') + '</span>').join('<span class="sp"> </span>');
  n++;
  if (reduceMotion()) { el.classList.add('done'); th.classList.add('show'); return; }
  el.classList.remove('done'); void el.offsetWidth; el.classList.add('play');
  heroTimer = setTimeout(() => { el.classList.add('done'); th.classList.add('show'); }, TEXT.length * 70 + 650);
}


/* ---------- ค้นหาสวัสดิการ (ค้นจากชื่อเอกสารทุกเมนู + ชื่อเมนู) ---------- */
let DOCIDX = null;
/* แบบฟอร์มที่เก็บในโฟลเดอร์ forms (จาก info ใน MENUS) ให้ค้นหาเจอด้วย */
const STATIC_DOCS = MENUS.filter(m => m.info).flatMap(m => Object.entries(m.info).flatMap(([s, inf]) => inf.items.filter(x => x.file)
  .map(x => ({ id: 'static:' + x.file, key: m.id + ':' + s, name: x.t + ' — ' + (x.note || ''), type: 'PDF', link: x.file, fileId: '' }))));
$('#fs').innerHTML += MENUS.filter(m => m.t && !m.act && !m.hide && m.id !== 'home').map(m => `<option value="${m.id}">${esc(m.t)}</option>`).join('');
async function loadDocIndex() { if (DOCIDX && !window.__docDirty) return; window.__docDirty = false; try { DOCIDX = await serverQuiet('getAllDocs'); } catch (err) { DOCIDX = []; } DOCIDX = DOCIDX.concat(STATIC_DOCS); doFind(); }
function doFind() {
  const q = $('#fq').value.trim(), cat = $('#fs').value, box = $('#fres');
  if (!q && !cat) { box.innerHTML = ''; return; }
  const hit = s => !q || String(s).toLowerCase().includes(q.toLowerCase());
  const menus = IDX.filter(x => x.m.id !== 'home' && (!cat || x.m.id === cat) && hit(x.l + ' ' + x.p)).slice(0, 8);
  const docs = (DOCIDX || []).filter(d => (!cat || d.key.split(':')[0] === cat) && hit(d.name)).slice(0, 20);
  if (!menus.length && !docs.length) { box.innerHTML = `<div class="fnone">${DOCIDX ? 'ไม่พบเอกสารหรือเมนูที่ค้นหา' : 'กำลังโหลดรายการเอกสาร...'}</div>`; return; }
  box.innerHTML = menus.map(x => `<button class="fchip" data-go="${x.m.id}"${x.s !== null ? ` data-sub="${x.s}"` : ''}>${esc(x.l)}${x.p ? ` <small>· ${esc(x.p)}</small>` : ''}</button>`).join('')
    + docs.map(d => { const m = menuById(d.key.split(':')[0]); const si = d.key.split(':')[1]; const url = d.fileId ? MEDIA.view(d.fileId) : d.link;
      return `<a class="fdoc" href="${esc(url)}" target="_blank" rel="noopener"><span class="fi">${fileIcon(d.type)}</span><span><b>${esc(d.name)}</b><small>${esc(m ? m.t : '')}${m && (m.sub || m.sec) && si !== '-' ? ' › ' + esc(m.sub ? m.sub[+si] : (m.sec[+si] || {}).t) : ''}</small></span></a>`; }).join('');
}
$('#fq').addEventListener('input', doFind); $('#fs').addEventListener('change', doFind);
$('#fq').addEventListener('focus', loadDocIndex);
$('#fq').addEventListener('keydown', e => { if (e.key === 'Enter') doFind(); });
$('#fgo').onclick = () => { loadDocIndex(); doFind(); };

/* ---------- สวัสดิการของเรา: การ์ดไอคอนจากรายการเมนู (เพิ่มเมนูใน MENUS แล้วการ์ดขึ้นเอง) ---------- */
function renderTiles() {
  const box = $('#wfTiles'); if (!box) return;
  box.innerHTML = MENUS.filter(m => m.t && !m.act && !m.hide && m.id !== 'home').map((m, i) => {
    const sub = m.desc ? m.desc : m.sec ? m.sec.map(x => x.t).join(' / ') : m.sub ? m.sub.slice(0, 2).join(' / ') + (m.sub.length > 2 ? ' …' : '') : 'เอกสารและแบบฟอร์ม';
    return `<button class="wtile${i % 2 ? ' gold' : ''}" data-go="${m.id}"><span class="wic">${icon(m.i, 24)}</span><b>${esc(m.t)}</b><small>${esc(sub)}</small></button>`;
  }).join('');
}
/* renderTiles(); — เลิกใช้แล้ว: การ์ดสวัสดิการของเราอยู่ใน js/ourwelfare.js */
$('#heroAll').onclick = () => {   // จอคอมฯ มีเมนูซ้ายอยู่แล้ว จึงเลื่อนลงไปที่การ์ด "สวัสดิการของเรา"
  if (!DOCK.matches) { openSb(); return; }
  $('#wfTiles').closest('.band').scrollIntoView({ behavior: reduceMotionG() ? 'auto' : 'smooth', block: 'start' });
};

/* ---------- โหลดข้อมูล ---------- */
function renderAll() { renderBanner(); renderPR(); renderCal(); renderEv(); }
ROLE_HOOKS.push(renderAll);
VIEW_HOOKS.home = async () => {
  renderAll(); loadDocIndex();
  try { const d = await serverQuiet('getHomeData'); PR = d.pr || PR; EV = d.holidays || []; BANNER = d.banner || null; loaded = true; renderAll(); } catch (err) { loaded = true; renderAll(); }
};
} catch (e) { showErr('หน้าแรก', e); }


/* =====================================================================
 *  หน้าเอกสาร: ระเบียบ / แบบฟอร์ม / ตัวอย่าง / ลิงก์ ของทุกเมนู
 *  (เมนูที่ไม่ได้กำหนด view จะใช้หน้านี้อัตโนมัติ — ผู้ดูแลอัปโหลดเอกสารได้เอง)
 * ===================================================================== */
try {
let KEY = '', MENU = null, SUB = null, SIDX = null, DOCS = [], loading = false;
const isLinkPage = () => SUB === 'ลิงก์';
const docSrc = () => document.querySelector('input[name="docSrc"]:checked').value;
document.querySelectorAll('input[name="docSrc"]').forEach(r => r.onchange = () => { $('#docFileBox').hidden = docSrc() !== 'file'; $('#docLinkBox').hidden = docSrc() !== 'link'; });

/* สีพาสเทลหัวข้อหน้าเอกสาร (วนตามลำดับเมนู): [สีไล่ 1, สีไล่ 2, สีไอคอน] */
const DOC_PAL = [['#e3f4f7', '#d5ecf9', '#2f7fa6'], ['#fde8ec', '#fdf1e4', '#d0566b'], ['#e7f6ec', '#eef7dc', '#2e8b57'], ['#efeafd', '#fbe9f5', '#7a5af5'], ['#fff3dc', '#fde9df', '#d48a0c'], ['#e6f0fd', '#e9f8f6', '#3d6fb6']];
/* ไอคอนไฟล์ตามประเภท */
function fileIcon(type) {
  const t = String(type || '').toUpperCase();
  const k = t === 'LINK' ? 'link' : /PDF/.test(t) ? 'pdf' : /PNG|JPG|JPEG|GIF|WEBP|HEIC/.test(t) ? 'img' : /DOC/.test(t) ? 'doc' : /XLS|CSV/.test(t) ? 'xls' : /PPT/.test(t) ? 'ppt' : /MP4|MOV|AVI|WEBM/.test(t) ? 'vid' : 'file';
  const C = { pdf: ['#fdecef', '#e0475b'], img: ['#efeafd', '#7a5af5'], doc: ['#e6f0fd', '#2f6fd0'], xls: ['#e4f6ec', '#1f9d60'], ppt: ['#fdeee2', '#e07a2e'], vid: ['#fbe9f5', '#c2448f'], link: ['#e3f4f7', '#24849a'], file: ['#eef1f3', '#5f7378'] }[k];
  const G = {
    pdf: '<path d="M7 3h7l5 5v13H7z" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="4" y="12" width="12" height="7" rx="1.5" fill="currentColor"/><text x="10" y="17.6" text-anchor="middle" font-size="5" font-weight="700" fill="#fff" font-family="Arial">PDF</text>',
    img: '<rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="#fff" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="10" r="1.8" fill="currentColor"/><path d="m5 17 4.5-4.5 3 3 2.5-2.5 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    doc: '<path d="M7 3h7l5 5v13H7z" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v5h5M9.5 12h6M9.5 15h6M9.5 18h4" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    xls: '<path d="M7 3h7l5 5v13H7z" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9.5 11h7v7h-7zM9.5 14.5h7M13 11v7" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    ppt: '<rect x="3.5" y="5" width="17" height="12" rx="2" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M12 17v3M8.5 20h7" stroke="currentColor" stroke-width="1.6"/><path d="M9 14V9l5 2.5z" fill="currentColor"/>',
    vid: '<rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M10 9v6l5-3z" fill="currentColor"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    file: '<path d="M7 3h7l5 5v13H7z" fill="#fff" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.6"/>'
  }[k];
  return `<span class="ficon" style="background:${C[0]};color:${C[1]}" title="${esc(t)}"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">${G}</svg></span>`;
}
function renderDocs() {
  const link = isLinkPage(), word = link ? 'ลิงก์' : 'เอกสาร';
  $('#docCrumb').textContent = SUB ? MENU.t : 'สวัสดิการและสิทธิประโยชน์';
  $('#docTitle').textContent = SUB || MENU.t;
  $('#docDesc').textContent = link ? 'ลิงก์ที่เกี่ยวข้อง กดปุ่ม “เปิด” เพื่อไปยังหน้าเว็บนั้น'
    : 'เอกสาร แบบฟอร์ม และระเบียบที่เกี่ยวข้อง กด “ดู” เพื่อเปิดดูในหน้านี้ หรือ “เปิด” เพื่อดาวน์โหลด';
  /* ข้อความแนะนำของหัวข้อย่อยนี้ (ถ้ามี) */
  const info = MENU.info && SIDX !== null ? MENU.info[SIDX] : null;
  $('#docInfo').hidden = !info;
  $('#docInfo').innerHTML = info ? `<div class="card dinfo"><h2>${esc(info.h || '')}</h2><ol>${info.items.map((x, n) =>
    `<li><span class="dn">${n + 1}</span><div class="dt"><b>${esc(x.t)}</b>${x.note ? ` <span>${esc(x.note)}</span>` : ''}${x.warn ? `<em>${esc(x.warn)}</em>` : ''}${x.tip ? `<p class="dtip">${esc(x.tip)}</p>` : ''}</div>`
    + (x.file ? `<span class="dfbtn"><a class="btn sm" href="${esc(x.file)}" target="_blank" rel="noopener">ดู / พิมพ์</a><a class="btn sm pri" href="${esc(x.file)}" download="${esc(x.dl || '')}">ดาวน์โหลด</a></span>` : '')
    + (x.go ? `<button class="btn sm pri" data-go="${esc(x.go[0])}"${x.go[1] !== undefined ? ` data-sub="${x.go[1]}"` : ''}>${esc(x.btn || 'ไปที่หน้า')} →</button>` : '') + '</li>').join('')}</ol></div>` : '';
  /* หน้าที่มีข้อความแนะนำ: ซ่อนส่วนไฟล์เมื่อยังไม่มีไฟล์ (ผู้ดูแลยังเห็นเพื่อเพิ่มไฟล์ได้) */
  const hideFiles = !!info && !ADMIN && !loading && !DOCS.length;
  $('#docHead').hidden = hideFiles; $('#docList').hidden = hideFiles;
  $('#docCount').textContent = `${info ? 'ไฟล์ประกอบ' : word} (${loading ? '…' : DOCS.length})`;
  $('#docAdd').hidden = !ADMIN; $('#docAdd').textContent = '+ เพิ่ม' + word;
  if (loading) { $('#docList').innerHTML = '<div class="dcard skel" style="height:190px"></div><div class="dcard skel" style="height:190px"></div>'; return; }
  $('#docList').innerHTML = DOCS.length ? DOCS.map(d => {
    const url = d.fileId ? MEDIA.view(d.fileId) : d.link;
    return `<article class="dcard"><span class="dic">${fileIcon(d.type)}</span><h3>${esc(d.name)}</h3><small>${d.type === 'LINK' ? 'ลิงก์ไปยังหน้าเว็บ' : 'ไฟล์ ' + esc(d.type)}</small><div class="dact">`
      + (d.fileId && /PDF|JPG|JPEG|PNG/.test(d.type) ? `<button class="btn sm" data-doc-view="${esc(d.id)}">ดู</button>` : '')
      + `<a class="btn sm pri" href="${esc(url)}" target="_blank" rel="noopener">เปิด</a>`
      + (ADMIN ? `<button class="btn sm del" data-doc-del="${esc(d.id)}">ลบ</button>` : '') + '</div></article>';
  }).join('') : `<div class="dempty">ยังไม่มี${word}${ADMIN ? ` — กด “+ เพิ่ม${word}” เพื่อเพิ่ม` : ' — ผู้ดูแลระบบจะเพิ่มเร็ว ๆ นี้'}</div>`;
}



VIEW_HOOKS.docs = async (m, s) => {
  MENU = m; SIDX = s; SUB = s === null ? null : m.sub[s]; KEY = m.id + ':' + (s === null ? '-' : s);
  loading = true; DOCS = []; renderDocs();
  const want = KEY;
  try { const r = await serverQuiet('getDocs', want); if (want === KEY) { DOCS = r; loading = false; renderDocs(); } } catch (err) { loading = false; renderDocs(); }
};
ROLE_HOOKS.push(() => { if (MENU) renderDocs(); });

$('#docList').addEventListener('click', async e => {
  const v = e.target.closest('[data-doc-view]'), dl = e.target.closest('[data-doc-del]');
  if (v) { const d = DOCS.find(x => x.id === v.dataset.docView); viewMedia(d.name, `<iframe src="${esc(MEDIA.preview(d.fileId))}"></iframe>`, MEDIA.view(d.fileId)); }
  if (dl && await ask('ลบเอกสารนี้?', 'เอกสารจะถูกลบออกจากหน้านี้ และไฟล์จะถูกย้ายไปถังขยะใน Google Drive', 'ลบ')) {
    try { DOCS = await server('deleteDoc', ADMIN.token, dl.dataset.docDel); window.__docDirty = true; renderDocs(); toast('ลบแล้ว'); } catch (err) {}
  }
});
/* หน้าต่างเพิ่มเอกสาร: openDocModal(รหัสที่เก็บ, หัวข้อหน้าต่าง, เป็นลิงก์?, ทำอะไรต่อเมื่อบันทึกแล้ว, ชื่อเริ่มต้น) */
let DOC_TGT = null;
window.openDocModal = (key, title, link, done, name) => {
  DOC_TGT = { key, done };
  $('#docMTitle').textContent = title;
  $('#docN').value = name || ''; $('#docF').value = ''; $('#docL').value = ''; $('#docErr').textContent = '';
  document.querySelector(`input[name="docSrc"][value="${link ? 'link' : 'file'}"]`).checked = true;
  $('#docFileBox').hidden = link; $('#docLinkBox').hidden = !link;
  showModal('#mDoc');
};
$('#docAdd').onclick = () => {
  const link = isLinkPage();
  openDocModal(KEY, 'เพิ่ม' + (link ? 'ลิงก์' : 'เอกสาร') + ' — ' + (SUB || MENU.t), link, r => { DOCS = r; renderDocs(); });
};
$('#docSave').onclick = async () => {
  const name = $('#docN').value.trim();
  if (!name) { $('#docErr').textContent = 'กรุณากรอกชื่อเอกสาร'; return; }
  let file = null, link = '';
  if (docSrc() === 'file') {
    const f = $('#docF').files[0];
    if (!f) { $('#docErr').textContent = 'กรุณาเลือกไฟล์'; return; }
    try { file = await readFile(f); } catch (err) { $('#docErr').textContent = err.message; return; }
  } else {
    link = $('#docL').value.trim();
    if (!/^https?:\/\//.test(link)) { $('#docErr').textContent = 'กรุณาวางลิงก์ที่ขึ้นต้นด้วย https://'; return; }
  }
  try { const r = await server('addDoc', ADMIN.token, DOC_TGT.key, { name, link }, file); window.__docDirty = true; hideModal('#mDoc'); DOC_TGT.done(r); toast('บันทึกแล้ว'); } catch (err) {}
};
} catch (e) { showErr('หน้าเอกสาร', e); }


/* ---------- เริ่มทำงาน ---------- */
function startApp() { try { setAdmin(ADMIN); go('home'); } catch (e) { showErr('เริ่มระบบ', e); } }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startApp); else startApp();
