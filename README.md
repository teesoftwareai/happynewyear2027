# Happy New Year 2027

เว็บสร้างการ์ดอวยพรปีใหม่ 2027 เลือกดีไซน์ ปรับข้อความ สร้างคำอวยพรภาษาไทย และส่งให้เพื่อน/กลุ่มผ่าน LINE LIFF Share Target Picker

## ฟีเจอร์
- เทมเพลตการ์ด 6 สไตล์ พร้อมตัวอย่างสดขณะปรับแต่ง
- กำหนดชื่อผู้รับ ชื่อผู้ส่ง และแก้ข้อความได้เอง
- ตัวช่วยสร้างคำอวยพรตามโทน (อบอุ่น/ทางการ/สนุก/สั้น) และหัวข้อ (ทั่วไป/สุขภาพ/ความสำเร็จ/ความรัก/การงาน)
- ไม่ต้องใช้ AI API key หรือฐานข้อมูล ระบบสร้างข้อความในเบราว์เซอร์
- ส่งการ์ดเป็น LINE Flex Message พร้อมภาพการ์ด ชื่อผู้ส่ง และรูปโปรไฟล์ LINE ผ่าน Share Target Picker
- เปิดนอก LINE ใช้ Web Share API หรือคัดลอกข้อความเป็นทางเลือก
- Responsive สำหรับมือถือ แท็บเล็ต และเดสก์ท็อป

## เทคโนโลยี
ใช้ Font Awesome สำหรับไอคอน และ Google Font Prompt สำหรับภาษาไทย
Next.js 15 App Router, React, TypeScript, Tailwind CSS 4, LINE LIFF SDK และ Google Font Prompt

## 1. เตรียมเครื่อง
- Node.js 20.9 หรือใหม่กว่า
- npm
- Git (กรณี clone repository)

## 2. ติดตั้งและรันในเครื่อง
```bash
git clone https://github.com/teesoftwareai/happynewyear2027.git
cd happynewyear2027
npm install
cp .env.example .env.local
npm run dev
```
เปิด http://localhost:3000

Windows PowerShell ใช้คำสั่ง `Copy-Item .env.example .env.local` แทน `cp` ได้

## 3. ตั้งค่า LINE LIFF (ทำครั้งเดียว)
1. เปิด [LINE Developers Console](https://developers.line.biz/console/) และเข้าสู่ระบบด้วยบัญชี LINE
2. เลือก Provider ที่ต้องการ หรือสร้าง Provider ใหม่
3. สร้าง **LINE Login Channel** หากยังไม่มี (เลือกข้อมูลประเทศ/ภูมิภาคและอีเมลตามจริง)
4. เปิด Channel แล้วไปที่แท็บ **LIFF** จากนั้นกด **Add**
5. ตั้งชื่อ LIFF app เช่น Happy New Year 2027
6. เลือก Size เป็น **Full**
7. ตั้ง Endpoint URL เป็น URL เว็บที่ deploy แล้ว เช่น `https://happynewyear2027.vercel.app` (ห้ามใส่ URL localhost ใน Production)
8. เลือก Scope `profile` และ `openid` ได้ หากต้องการใช้ข้อมูลโปรไฟล์ในอนาคต; เลือก Scope `profile` เพื่อแสดงชื่อและรูปโปรไฟล์ผู้ส่งในการ์ด Flex Message
9. เปิดการใช้งาน **shareTargetPicker** ใน LIFF tab และยอมรับ **Agreement Regarding Use of Information** ตามหน้าจอของ LINE Developers Console
10. กดบันทึก แล้วคัดลอก **LIFF ID** ซึ่งมีรูปแบบคล้าย `1234567890-AbCdEfGh`

สำคัญ: Share Target Picker ต้องเปิดใช้งานใน Console และผู้ใช้ต้อง Login แล้ว หาก `liff.isApiAvailable('shareTargetPicker')` แจ้งว่าไม่พร้อม ระบบจะใช้ Web Share หรือคัดลอกข้อความแทน

## 4. ตั้งค่า Environment Variables
สร้าง/แก้ไขไฟล์ `.env.local` ที่ root ของโปรเจกต์:
```env
NEXT_PUBLIC_LIFF_ID=1656032875-ak7bogVj
NEXT_PUBLIC_APP_URL=https://happynewyear2027.vercel.app
```
- `NEXT_PUBLIC_LIFF_ID`: LIFF ID จากขั้นตอนก่อนหน้า
- `NEXT_PUBLIC_APP_URL`: URL จริงของเว็บไซต์ ใช้เป็นลิงก์แนบไปกับข้อความแชร์
- ห้ามใส่ Channel secret, access token หรือรหัสลับใด ๆ ในตัวแปรที่ขึ้นต้นด้วย `NEXT_PUBLIC_`

หากยังไม่มี LIFF ID ให้เว้นค่าว่างได้ เว็บยังเปิดใช้งานตัวแก้ไขการ์ด ตัวช่วยสร้างคำอวยพร และการคัดลอกข้อความได้

หลังแก้ `.env.local` ให้หยุด dev server แล้วรัน `npm run dev` ใหม่

## 5. Deploy ด้วย Vercel
1. Push โค้ดขึ้น GitHub และเปิด [Vercel](https://vercel.com/)
2. เลือก **Add New → Project** แล้ว Import `teesoftwareai/happynewyear2027`
3. Framework Preset ใช้ **Next.js** (ค่าเริ่มต้น)
4. ใน Environment Variables เพิ่ม `NEXT_PUBLIC_LIFF_ID` และ `NEXT_PUBLIC_APP_URL`
5. กด Deploy และรอ Build เสร็จ
6. คัดลอก Production URL แล้วกลับไป LINE Developers Console
7. ตั้ง LIFF Endpoint URL ให้ตรงกับ Production URL ทุกตัวอักษร (รวม https และ path หากมี)
8. เปิดเว็บจากแอป LINE บนมือถือ ลองเลือกการ์ดและกดส่งผ่าน LINE

## 6. วิธีใช้งาน
1. เลือกเทมเพลตจากแถบตัวเลือก
2. กรอกชื่อผู้รับและชื่อผู้ส่ง (ไม่บังคับ)
3. เลือกโทนและหัวข้อ แล้วกด **สร้างคำอวยพรให้ฉัน** หรือพิมพ์แก้ข้อความเอง
4. ตรวจสอบตัวอย่างการ์ดด้านขวา/ด้านล่าง
5. กด **ส่งการ์ดผ่าน LINE** แล้วเลือกเพื่อนหรือกลุ่มใน Share Target Picker
6. หากเปิดผ่านเบราว์เซอร์ทั่วไป สามารถใช้ปุ่มคัดลอกแล้วนำข้อความไปวางใน LINE ได้

## 7. คำสั่งที่ใช้บ่อย
```bash
npm run dev     # เริ่มโหมดพัฒนา
npm run build   # ตรวจสอบและ build production
npm run start   # รัน production build ในเครื่อง
npm run lint    # ตรวจ ESLint
```

## ข้อจำกัดและการแก้ปัญหา
- **ไม่เห็นหน้าต่างเลือกผู้รับ:** เปิดเว็บจาก LIFF ใน LINE, ตรวจสอบว่า Login แล้ว และเปิด `shareTargetPicker` พร้อมยอมรับข้อตกลงใน LINE Developers Console
- **ยังไม่ได้ตั้ง LIFF ID:** ใส่ `NEXT_PUBLIC_LIFF_ID` ใน Vercel และ deploy ใหม่
- **แชร์จาก Browser ไม่ได้:** ใช้ปุ่มคัดลอกข้อความ แล้วนำไปวางใน LINE
- **ลิงก์ที่ส่งไม่ตรงโดเมน:** ตรวจสอบ `NEXT_PUBLIC_APP_URL` และ LIFF Endpoint URL
- **เปลี่ยน Environment Variables แล้วไม่เปลี่ยน:** สั่ง Redeploy เพื่อให้ Next.js อ่านค่าใหม่

## หมายเหตุเรื่องรูปการ์ด
เมื่อแชร์ผ่าน LINE LIFF ระบบจะส่งภาพการ์ด PNG พร้อมข้อความและ URL โดยสร้างภาพจากค่าที่เลือกแบบไดนามิกผ่าน Next.js Route Handler ส่วนการแชร์ผ่านเมนู Web Share ในเบราว์เซอร์ทั่วไปจะส่งข้อความและ URL เป็นหลัก ทั้งนี้ผู้รับสามารถเปิด URL เพื่อสร้างการ์ดของตนเองได้

พัฒนาโดย **ครบเครื่องเรื่องไอที**