/* =====================================================================
 *  ลูกเล่นการเปลี่ยนหน้า (แบบวิดีโอตัวอย่าง)
 *  ทุกครั้งที่เปิดเมนู: หน้าใหม่ค่อย ๆ ปรากฏ แล้วหัวข้อ → การ์ด → รายการ ลอยขึ้นมาทีละชิ้นต่อเนื่องกัน
 *  ส่วนที่อยู่ด้านล่างจอ จะลอยขึ้นมาเมื่อเลื่อนลงไปถึง
 *  ปิดลูกเล่นทั้งหมด: เปลี่ยน MOTION_ON เป็น false  |  ผู้ที่ตั้งค่าเครื่องให้ "ลดการเคลื่อนไหว" จะไม่เห็นลูกเล่นนี้
 * ===================================================================== */
try {
const MOTION_ON = true;
const MOTION_GAP = 90;      // ระยะห่างระหว่างแต่ละชิ้น (มิลลิวินาที)
const MOTION_DUR = 650;     // ความยาวการลอยขึ้นของแต่ละชิ้น (มิลลิวินาที)
/* ชิ้นส่วนที่จะลอยขึ้นมา (เรียงตามลำดับในหน้า) */
const MOTION_SEL = [
  '.htext > *', '.ghead', '.dhead > *', '.title', '.dcard', '.dinfo', '.dempty',
  '.op-st', '.ei-note', '.wfx-sec', '.wfx-card', '.pcard', '.side2', '.card.cal', '.find', '.paperwrap', '.toolbar'
].join(',');

const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const can = () => MOTION_ON && !reduce() && 'animate' in Element.prototype;
let seen = new WeakSet(), lastSwitch = 0, queued = false;

function play(el, delay) {
  el.animate([
    { opacity: 0, transform: 'translateY(22px) scale(.985)', filter: 'blur(3px)' },
    { opacity: 1, transform: 'none', filter: 'none' }
  ], { duration: MOTION_DUR, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return; io.unobserve(en.target); play(en.target, 0);
}), { rootMargin: '0px 0px -8% 0px' }) : null;

function enter(view) {
  if (!view || !can()) return;
  const vh = window.innerHeight; let i = 0;
  view.querySelectorAll(MOTION_SEL).forEach(el => {
    if (seen.has(el) || !el.offsetParent || el.closest('.prman, .modal')) return;
    seen.add(el);
    const r = el.getBoundingClientRect();
    if (r.bottom < 0) return;
    if (r.top < vh * 1.02 || !io) play(el, Math.min(i++, 14) * MOTION_GAP);
    else io.observe(el);
  });
}
const current = () => document.querySelector('main > section.view:not([hidden])');

/* เปลี่ยนหน้า */
function onSwitch(v) {
  if (!can()) return;
  seen = new WeakSet(); lastSwitch = performance.now();
  if (io) io.disconnect();
  v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
  requestAnimationFrame(() => enter(v));
}
new MutationObserver(ms => ms.forEach(m => { if (!m.target.hidden) onSwitch(m.target); }))
  .observe(document.querySelector('main'), { attributes: true, attributeFilter: ['hidden'], subtree: true });
/* เนื้อหาที่โหลดตามมาทีหลัง (เช่น รายการเอกสาร) ภายใน 3 วินาทีหลังเปลี่ยนหน้า ให้ลอยขึ้นต่อเนื่องด้วย */
new MutationObserver(() => {
  if (queued || performance.now() - lastSwitch > 3000) return;
  queued = true; setTimeout(() => { queued = false; enter(current()); }, 40);
}).observe(document.querySelector('main'), { childList: true, subtree: true });

/* เปิดเว็บครั้งแรก */
lastSwitch = performance.now();
requestAnimationFrame(() => enter(current()));
} catch (e) { showErr('ลูกเล่นการเปลี่ยนหน้า', e); }
