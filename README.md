# Happy New Year 2027 🎉

เว็บสร้างการ์ดอวยพรปีใหม่ 2027 พร้อมตัวช่วยสร้างคำอวยพรภาษาไทย และส่งผ่าน LINE LIFF Share Target Picker

## คุณสมบัติ
- เทมเพลตการ์ด 6 แบบ พร้อมตัวอย่างสด
- ปรับชื่อผู้รับ ชื่อผู้ส่ง และข้อความได้
- สร้างคำอวยพรภาษาไทยจากชุดข้อความในระบบ ไม่ต้องใช้ AI API key
- ส่งผ่าน LINE Share Target Picker เมื่อเปิดใน LINE LIFF
- เปิดนอก LINE ใช้ Web Share API หรือคัดลอกข้อความได้
- Responsive รองรับมือถือและเดสก์ท็อป

## เริ่มต้น
ต้องใช้ Node.js 20.9 ขึ้นไป
```bash
npm install
cp .env.example .env.local
npm run dev
```
เปิด http://localhost:3000

## ตั้งค่า LINE LIFF
1. เข้า https://developers.line.biz/console/ แล้วเลือกหรือสร้าง LINE Login Channel
2. ไปที่แท็บ LIFF แล้วกด Add
3. ตั้ง Endpoint URL เป็น URL เว็บที่ deploy แล้ว เช่น https://your-domain.vercel.app
4. เลือก LIFF size เป็น Full และเปิด scope profile/openid หากต้องการข้อมูลโปรไฟล์
5. เปิดใช้งาน Share Target Picker ตามตัวเลือกที่ LINE Developers Console แสดง และตรวจสอบสิทธิ์/ข้อกำหนดล่าสุดของ LINE
6. คัดลอก LIFF ID แล้วใส่ใน .env.local

```env
NEXT_PUBLIC_LIFF_ID=ใส่_LIFF_ID_ที่นี่
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```
> LIFF ID เป็น public identifier ไม่ใช่ Channel secret ห้ามใส่ Channel secret หรือ access token ลับในตัวแปร NEXT_PUBLIC

หากยังไม่มี LIFF ID สามารถทดสอบการสร้างการ์ดและคัดลอกข้อความได้ก่อน

## Deploy บน Vercel
1. Import repository teesoftwareai/happynewyear2027 ใน Vercel
2. เลือก Framework Preset: Next.js
3. ตั้ง NEXT_PUBLIC_LIFF_ID และ NEXT_PUBLIC_APP_URL ใน Environment Variables
4. Deploy แล้วนำ URL Production ไปตั้งเป็น LIFF Endpoint URL ใน LINE Developers Console
5. เปิดเว็บไซต์จากแอป LINE เพื่อทดสอบ Share Target Picker

## วิธีใช้
1. เลือกเทมเพลต 2. ระบุชื่อผู้รับ/ผู้ส่ง 3. กดสร้างคำอวยพรหรือเขียนเอง
4. ตรวจสอบตัวอย่างการ์ด แล้วกดส่งการ์ดผ่าน LINE

## หมายเหตุ
- ระบบช่วยเขียนคำอวยพรทำงานในเบราว์เซอร์จากคลังข้อความ ไม่ต้องตั้งค่า AI API
- Share Target Picker ต้องทำงานในบริบท LIFF/LINE และเป็นไปตามข้อกำหนดของ LINE
- ระบบแชร์ข้อความพร้อม URL เว็บ ไม่ได้แนบภาพการ์ดเป็นไฟล์ภาพโดยอัตโนมัติ

พัฒนาโดย **ครบเครื่องเรื่องไอที**