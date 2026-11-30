# Nangrong Activity Calendar
เว็บไซต์ต้นแบบปฏิทินกิจกรรมวิทยาลัยเทคนิคนางรอง พัฒนาด้วย HTML5, CSS3 และ Vanilla JavaScript

## ฟีเจอร์
- ปฏิทินรายเดือน 7 วัน พร้อมไฮไลต์วันที่ปัจจุบัน
- ค้นหาและกรองตามกลุ่มเป้าหมายและประเภทกิจกรรม
- มุมมองปฏิทินและมุมมองรายการ รองรับมือถือ
- ดูรายละเอียดกิจกรรม
- โหมดครูสำหรับเพิ่ม แก้ไข และลบกิจกรรม
- บันทึกข้อมูลใน LocalStorage ของเบราว์เซอร์

## โครงสร้างโปรเจกต์
```text
nangrong-activity-calendar/
├── index.html
├── README.md
├── assets/
│   └── images/
├── css/
│   └── style.css
└── js/
    ├── data.js
    └── app.js
```

## วิธีเปิดใน VS Code
1. แตกไฟล์ ZIP
2. เปิดโฟลเดอร์ `nangrong-activity-calendar` ด้วย Visual Studio Code
3. ติดตั้งส่วนขยาย Live Server (ถ้ายังไม่มี)
4. คลิกขวา `index.html` แล้วเลือก **Open with Live Server**

## วิธีใช้งาน
- ใช้ปุ่มลูกศรเพื่อเปลี่ยนเดือน และปุ่ม “วันนี้” เพื่อกลับเดือนปัจจุบัน
- พิมพ์คำค้นหรือเลือกตัวกรองเพื่อค้นหากิจกรรม
- คลิกกิจกรรมเพื่ออ่านรายละเอียด
- กด “เข้าสู่โหมดครู” เพื่อแสดงปุ่มเพิ่มกิจกรรม
- ในโหมดครู สามารถเพิ่มกิจกรรม คลิกกิจกรรมเพื่อแก้ไขหรือลบได้
- ข้อมูลที่เพิ่มจะอยู่ใน LocalStorage ของเบราว์เซอร์และอุปกรณ์นั้น

> หมายเหตุ: โหมดครูในโปรเจกต์นี้เป็นเพียงการจำลองฝั่ง Frontend ไม่มีระบบล็อกอินหรือสิทธิ์ผู้ใช้จริง และข้อมูล LocalStorage ไม่ได้ซิงก์ข้ามอุปกรณ์

## เผยแพร่ผ่าน GitHub Pages
1. สร้าง Repository ใหม่บน GitHub ชื่อ `nangrong-activity-calendar`
2. อัปโหลดไฟล์และโฟลเดอร์ทั้งหมดขึ้น Repository
3. ไปที่ **Settings → Pages**
4. ในส่วน **Build and deployment** เลือก `Deploy from a branch`
5. เลือก Branch `main` และ Folder `/ (root)` แล้วกด Save
6. รอ GitHub สร้างเว็บไซต์ จากนั้นเปิด URL รูปแบบ:
   `https://ชื่อผู้ใช้.github.io/nangrong-activity-calendar/`

## ตัวอย่าง Commit
```bash
git init
git add .
git commit -m "Create project structure and HTML layout"
git commit -am "Add responsive calendar styling"
git add js/
git commit -m "Implement calendar and event management"
git branch -M main
git remote add origin https://github.com/USERNAME/nangrong-activity-calendar.git
git push -u origin main
```

## การแก้ไขข้อมูลตัวอย่าง
แก้ไขรายการเริ่มต้นใน `js/data.js` โดยใช้วันที่รูปแบบ `YYYY-MM-DD`
