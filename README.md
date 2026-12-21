# ระบบสวัสดิการและสิทธิประโยชน์
งานสวัสดิการและสิทธิประโยชน์ ฝ่ายทรัพยากรบุคคล โรงพยาบาลสมเด็จพระบรมราชเทวี ณ ศรีราชา สภากาชาดไทย

## โครงสร้าง
หน้าเว็บอยู่บน **GitHub Pages** ส่วนข้อมูล (Google Sheet / Drive) ทำงานผ่าน **Google Apps Script** ที่เป็น API

```
index.html            หน้าเว็บทั้งหมด (หน้าแรก + หน้าเอกสาร + เบิกค่าเล่าเรียนบุตร + popup)
css/style.css         หน้าตาทั้งระบบ + รูปแบบใบเบิกตอนพิมพ์
css/font.css          ฟอนต์ที่ฝังไว้ (ไม่ต้องแก้)
css/banner.css        รูปแบนเนอร์เริ่มต้นและโลโก้ (ไม่ต้องแก้)
forms/                ไฟล์แบบฟอร์ม PDF ให้ดาวน์โหลด (กำหนดใน info ของ MENUS ใน js/app.js)
img/share-wb.jpg      รูปตัวอย่างตอนส่งลิงก์ (1200 × 630) — ใส่ลิงก์เต็มแล้ว (https://welfare-somdej.github.io/WB-Center/) ถ้าย้ายเว็บให้แก้ og:url / og:image / twitter:image ใน index.html
img/favicon.svg,.png  ไอคอนบนแท็บเบราว์เซอร์
js/config.js          ★ ลิงก์ API (Web app URL) — ตั้งค่าที่นี่
js/api.js             ตัวเชื่อมหน้าเว็บกับ Apps Script
js/app.js             เมนู ค้นหา ผู้ดูแล หน้าแรก หน้าเอกสาร
js/edu.js             เบิกค่าเล่าเรียนบุตร (กรอกใบเบิกออนไลน์)
js/version.js         ป้ายเวอร์ชัน (ท้ายเมนูซ้าย / ท้ายหน้าเว็บ) — เลขอยู่ที่ APP_VERSION, APP_UPDATED ใน js/config.js
js/motion.js          ลูกเล่นการเปลี่ยนหน้า (ชิ้นส่วนลอยขึ้นทีละชิ้น) — ปิดได้ที่ MOTION_ON
js/ourwelfare.js      หน้าแรก › สวัสดิการของเรา (การ์ดแสดงรายการ) — แก้รายการที่ OUR_WELFARE
js/onepage.js         เมนูแบบหน้าเดียว (view: 'one', sec = หัวข้อ) เช่น เงินช่วยเหลือภัยพิบัติ
js/eduinfo.js         หน้าสวัสดิการเบิกค่าเล่าเรียนบุตร (เอกสารประกอบ + อัตราการเบิก) — แก้อัตราที่ EDU_RATES
apps-script/Code.gs   โค้ดฝั่งเซิร์ฟเวอร์ (วางใน Apps Script ไม่ได้รันบน GitHub)
```

## ติดตั้งครั้งแรก

### 1) ตั้งค่า Apps Script (หลังบ้าน)
1. เปิด Google Sheet เดิม → ส่วนขยาย → Apps Script
2. แทนที่เนื้อหา `Code.gs` ด้วยไฟล์ `apps-script/Code.gs` ใน repo นี้
3. ไฟล์ HTML เดิมใน Apps Script (Index, Css, Font, Banner, Home, AppJs, EduView, EduJs) ลบได้ ไม่ได้ใช้แล้ว
4. ⚙️ Project Settings → Script Properties → Add script property
   - Property: `ADMIN_CODES`
   - Value: เลขประจำตัวผู้ดูแล 7 หลัก คั่นด้วยจุลภาค เช่น `1234567,7654321`
   - **ห้ามใส่เลขผู้ดูแลไว้ในโค้ด เพราะ repo นี้เป็น public**
5. Deploy → New deployment → ประเภท **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - กด Deploy แล้วอนุญาตสิทธิ์ (Authorize) → คัดลอก **Web app URL** (ลงท้ายด้วย `/exec`)
6. ทดสอบ: เปิด URL นั้นในเบราว์เซอร์ ต้องเห็น `{"ok":true,"msg":"API ระบบสวัสดิการฯ ทำงานปกติ"}`

### 2) ตั้งค่าหน้าเว็บ
แก้ไฟล์ `js/config.js` วาง Web app URL ลงใน `API_URL`

### 3) เปิด GitHub Pages
Settings → Pages → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save
รอ 1–2 นาที เว็บจะอยู่ที่ `https://<ชื่อบัญชี>.github.io/<ชื่อ repo>/`

## แก้ไขระบบภายหลัง
- แก้หน้าเว็บ (index.html, css, js) → commit บน GitHub → เว็บอัปเดตเองใน 1–2 นาที
- แก้ `Code.gs` → วางโค้ดใหม่ใน Apps Script → Deploy → **Manage deployments** → ✏️ แก้ deployment เดิม → Version: **New version** → Deploy
  (ใช้วิธีนี้ลิงก์ `/exec` จะเหมือนเดิม ไม่ต้องแก้ config.js — ถ้ากด New deployment จะได้ลิงก์ใหม่)
- เพิ่ม/เปลี่ยนผู้ดูแล → แก้ `ADMIN_CODES` ใน Script Properties (ไม่ต้อง Deploy ใหม่)
- ชื่อผู้ลงนามในใบเบิก → `SIGNERS` ใน `js/edu.js`
- เพิ่มเมนูเอกสาร → `MENUS` ใน `js/app.js`
