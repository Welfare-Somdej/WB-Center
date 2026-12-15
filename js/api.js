/* เรียกฟังก์ชันใน Code.gs ผ่านอินเทอร์เน็ต (ใช้แทน google.script.run)
 * ส่งแบบ text/plain เพื่อไม่ให้เบราว์เซอร์ต้องขออนุญาต CORS ก่อน */
function callApi(fn, args) {
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(API_URL))
    return Promise.reject(new Error('ยังไม่ได้ตั้งค่า API_URL ในไฟล์ js/config.js'));
  return fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn: fn, args: args || [] })
  })
    .then(r => { if (!r.ok) throw new Error('เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ (' + r.status + ')'); return r.json(); })
    .then(j => { if (!j || !j.ok) throw new Error((j && j.error) || 'เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง'); return j.data; },
          err => { throw (err instanceof SyntaxError ? new Error('เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง — ตรวจสอบว่า Deploy เป็น "Anyone" แล้ว') : err); });
}
