/* =====================================================================
 *  ตั้งค่าการเชื่อมต่อ — แก้ไขไฟล์นี้ไฟล์เดียว
 *  API_URL = ลิงก์ Web app ที่ได้จาก Apps Script (Deploy → New deployment → Web app)
 *  หน้าตาจะเป็นแบบ https://script.google.com/macros/s/xxxxxxxx/exec
 * ===================================================================== */
const API_URL = 'https://script.google.com/macros/s/AKfycbxVA2HA1FKPd_MMVMYrb1d62PHodf_yWLT0OHr9x78f9CvM4d08f-rayoE_BM3feW6Xpw/exec';

/* เลขเวอร์ชันระบบ — เปลี่ยนทุกครั้งที่ทำเวอร์ชันใหม่ (ให้ตรงกับ APP_VERSION ใน Code.gs) */
const APP_VERSION = '2.5';
const APP_UPDATED = '21 ธันวาคม 2569';   // วันที่อัปเดตเวอร์ชันนี้ (แสดงคู่กับเลขเวอร์ชัน)
