/* =====================================================================
 *  หน้าแรก › สวัสดิการของเรา — การ์ดพลิก (Flip)
 *  ชี้เมาส์ (หรือแตะบนมือถือ) แล้วการ์ดพลิกโชว์รายละเอียดด้านหลัง
 *  แก้ไขรายการได้ที่ OUR_WELFARE ด้านล่าง
 *    e = ภาพ (อีโมจิ)   t = ชื่อการ์ด   d = คำอธิบายด้านหลัง
 *    go = [ [ชื่อปุ่ม, รหัสเมนู], ... ] ปุ่มลัดไปหน้าเมนู (ไม่ใส่ = แสดงเบอร์ติดต่อแทน)
 * ===================================================================== */
try {
const WF_PHONE = 'โทร 038-320-200 ต่อ 23400';
const OUR_WELFARE = [
  { h: 'สวัสดิการและการเงิน', ic: '💼', unit: 'รายการ', items: [
    { e: '🏥', t: 'สิทธิรักษา ที่รพ.สมเด็จฯ ณ ศรีราชา และเครือสภากาชาดไทย', d: 'การเปิดสิทธิ ระเบียบ และแบบฟอร์มเบิกค่ารักษาพยาบาล', go: [['ดูเอกสาร', 'med']] },
    { e: '📚', t: 'สวัสดิการเบิกค่าเล่าเรียนบุตร', d: 'เอกสารประกอบ อัตราการเบิก และแบบฟอร์ม', go: [['ดูเอกสาร', 'edu']] },
    { e: '🏡', t: 'สวัสดิการสังหาริมทรัพย์', d: 'สอบถามรายละเอียดได้ที่งานสวัสดิการและสิทธิประโยชน์' },
    { e: '📝', t: 'สวัสดิการสินเชื่อ', d: 'สอบถามรายละเอียดได้ที่งานสวัสดิการและสิทธิประโยชน์' },
    { e: '💸', t: 'เงินช่วยเหลือพิเศษต่าง ๆ', go: [['ภัยพิบัติ', 'dis'], ['ครอบครัวถึงแก่กรรม', 'fam'], ['ฌาปนกิจสงเคราะห์', 'cre']] },
    { e: '💰', t: 'กองทุนสำรองเลี้ยงชีพ สภากาชาดไทย', d: 'ระเบียบ การเปลี่ยนแปลงกองทุนฯ และผู้รับผลประโยชน์', go: [['ดูเอกสาร', 'pvd']] }
  ] },
  { h: 'ด้านการลา', ic: '🗓️', unit: 'ประเภท', items: [
    { e: '🤒', t: 'ลาป่วย' }, { e: '🤱', t: 'ลาคลอดบุตร' }, { e: '👨‍🍼', t: 'ลาไปช่วยเหลือภริยาที่คลอดบุตร' },
    { e: '📅', t: 'ลากิจส่วนตัว' }, { e: '🏖️', t: 'ลาพักผ่อน' }, { e: '🛕', t: 'ลาอุปสมบทหรือลาไปประกอบพิธีฮัจย์' },
    { e: '🪖', t: 'ลาเข้ารับการตรวจเลือกหรือเตรียมพล' }, { e: '🎓', t: 'ลาไปศึกษา ฝึกอบรม หรือปฏิบัติการวิจัย' },
    { e: '🌐', t: 'ลาไปปฏิบัติงานในองค์กรระหว่างประเทศ' }, { e: '💑', t: 'ลาติดตามคู่สมรส' },
    { e: '🦾', t: 'ลาไปฟื้นฟูสมรรถภาพทางอาชีพ' }, { e: '🪷', t: 'ลาไปถือศีลและปฏิบัติธรรม' }
  ] }
];
const WF_PAL = ['#fde8ec', '#e6f0fb', '#fff3d9', '#e5f5ee', '#efe8fb', '#fdeee2'];

function renderOurWelfare() {
  const box = $('#wfTiles'); if (!box) return;
  box.className = 'wfx';
  box.innerHTML = OUR_WELFARE.map((g, gi) => `<div class="wfx-sec"><span>${g.ic}</span><b>${esc(g.h)}</b><em>${g.items.length} ${esc(g.unit)}</em><i></i></div>
    <div class="wfx-grid">${g.items.map((x, i) => {
      const back = x.go
        ? `<span class="wfx-go">${x.go.map(([l, id]) => `<button class="wfx-btn" data-go="${esc(id)}">${esc(l)} →</button>`).join('')}</span>`
        : `<span class="wfx-tel">📞 ${esc(WF_PHONE)}</span>`;
      return `<div class="wfx-card" tabindex="0" role="button" aria-label="${esc(x.t)} — แตะเพื่อดูรายละเอียด">
        <div class="wfx-in">
          <div class="wfx-f wfx-front"><span class="wfx-ill" style="background:${WF_PAL[(i + gi * 2) % WF_PAL.length]}" aria-hidden="true">${x.e}</span><b>${esc(x.t)}</b></div>
          <div class="wfx-f wfx-back${x.go && x.go.length > 1 ? ' many' : ''}"><span class="wfx-bi" aria-hidden="true">${x.e}</span><b>${esc(x.t)}</b>${x.d ? `<p>${esc(x.d)}</p>` : ''}${back}</div>
        </div></div>`;
    }).join('')}</div>`).join('');
}
renderOurWelfare();
/* มือถือ/แท็บเล็ต (ไม่มีเมาส์): แตะเพื่อพลิก แตะอีกครั้งเพื่อพลิกกลับ */
$('#wfTiles').addEventListener('click', e => {
  if (e.target.closest('[data-go]')) return;
  const c = e.target.closest('.wfx-card'); if (!c) return;
  const on = !c.classList.contains('flip');
  document.querySelectorAll('.wfx-card.flip').forEach(x => x.classList.remove('flip'));
  c.classList.toggle('flip', on);
});
$('#wfTiles').addEventListener('keydown', e => {
  const c = e.target.closest('.wfx-card'); if (!c || e.target !== c) return;
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('flip'); }
});
} catch (e) { showErr('สวัสดิการของเรา', e); }
