/* =====================================================================
 *  แสดงเวอร์ชันของระบบ
 *  - ป้ายเวอร์ชันที่ท้ายเมนูซ้าย และที่ท้ายหน้าเว็บ (เลขมาจาก APP_VERSION / APP_UPDATED ใน js/config.js)
 *  - กดที่ป้าย: แสดงเวอร์ชันหน้าเว็บ และเวอร์ชันระบบหลังบ้าน (Apps Script) ที่ใช้งานอยู่จริง
 * ===================================================================== */
try {
const VER_UPD = typeof APP_UPDATED !== 'undefined' ? APP_UPDATED : '';
document.querySelectorAll('.appVer, #appVer').forEach(e => e.textContent = APP_VERSION);
document.querySelectorAll('.appUpd').forEach(e => { e.textContent = VER_UPD; e.closest('.verupd') && (e.closest('.verupd').hidden = !VER_UPD); });
document.title = document.title.replace(/\s*\(v[\d.]+\)$/, '');

let serverVer = null;
async function getServerVer() {
  if (serverVer) return serverVer;
  try { const r = await fetch(API_URL, { method: 'GET' }); const j = await r.json(); serverVer = j && j.version ? String(j.version) : 'ไม่ทราบ'; }
  catch (err) { serverVer = 'ตรวจสอบไม่ได้'; }
  return serverVer;
}
async function showVersion() {
  const lines = v => `หน้าเว็บ (GitHub) : เวอร์ชัน ${APP_VERSION}${VER_UPD ? `\nอัปเดตล่าสุด : ${VER_UPD}` : ''}\nระบบหลังบ้าน (Apps Script) : ${v}`;
  $('#mB').classList.add('pre');
  const p = ask('เวอร์ชันของระบบ', lines('กำลังตรวจสอบ…'), 'ปิด', true);
  const v = await getServerVer();
  if ($('#modal').classList.contains('show') && $('#mT').textContent === 'เวอร์ชันของระบบ') $('#mB').textContent = lines(/^\d/.test(v) ? 'เวอร์ชัน ' + v : v);
  await p; $('#mB').classList.remove('pre');
}
document.addEventListener('click', e => { if (e.target.closest('[data-ver]')) showVersion(); });
} catch (e) { showErr('เวอร์ชันระบบ', e); }
