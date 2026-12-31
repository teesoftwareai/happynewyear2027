# Happy New Year 2027

## เปิดใช้งานผ่าน LINE LIFF

ลิงก์สำหรับเปิดระบบผ่าน LINE โดยตรง: https://liff.line.me/1656032875-ak7bogVj

ลิงก์นี้ใช้สำหรับแชร์ให้ผู้รับเปิดระบบและเขียนคำอวยพรตอบกลับ รวมถึงลิงก์ที่แนบไปกับการแชร์จากหน้าเว็บ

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

## ใช้ ChatGPT ช่วย Clone และพัฒนาโปรเจกต์

ส่วนนี้อธิบายการเชื่อมต่อ GitHub กับ ChatGPT และการใช้ Codex เพื่อให้ AI ช่วยอ่าน แก้ไข ทดสอบ และส่งการเปลี่ยนแปลงกลับไปยัง GitHub

> **ทำความเข้าใจก่อนเริ่ม:** การเชื่อมต่อแอป GitHub ใน ChatGPT ใช้สำหรับอ่านและวิเคราะห์ Repository เป็นหลัก ไม่สามารถ Push โค้ดได้โดยตรง หากต้องการให้ AI แก้ไฟล์และส่ง Commit กลับ GitHub ให้ใช้ **Codex** หรือ Clone ลงเครื่องแล้วใช้ Codex CLI/ส่วนขยาย IDE

### A. ติดตั้งและเชื่อมต่อ GitHub กับ ChatGPT

1. เข้าสู่ระบบ ChatGPT ด้วยบัญชีที่ต้องการใช้งาน
2. เปิด **Settings (การตั้งค่า) → Plugins** หรือ **Apps** (ชื่อเมนูอาจต่างกันตามหน้าจอและเวอร์ชัน)
3. ค้นหา **GitHub** แล้วเปิดหน้ารายละเอียด
4. กด **Install plugin** หากมีปุ่มนี้ จากนั้นกด **Connect**
5. ระบบจะพาไปยัง GitHub ให้เข้าสู่ระบบบัญชี GitHub ที่มีสิทธิ์เข้าถึง Repository
6. ตรวจสอบสิทธิ์ที่ร้องขอ แล้วกด Authorize/Install เพื่ออนุญาต ChatGPT
7. เลือกให้แอปเข้าถึง Repository ที่ต้องการ เช่น `happynewyear2027` (เลือกเฉพาะ Repository ที่จำเป็น)
8. กลับมาที่ ChatGPT และรอให้ Repository ปรากฏ หากยังไม่เห็น ให้ตรวจสอบการตั้งค่า Repository access ในหน้า GitHub App

ลิงก์โปรเจกต์: https://github.com/teesoftwareai/happynewyear2027

**ทดลองถาม ChatGPT หลังเชื่อมต่อแล้ว**
```text
ช่วยตรวจสอบ Repository teesoftwareai/happynewyear2027
อธิบายโครงสร้างโปรเจกต์ และบอกว่าไฟล์ใดควบคุมหน้าแก้ไขการ์ดกับ LINE Flex Message
ห้ามแก้ไขไฟล์จนกว่าฉันจะสั่ง
```

### B. ใช้ Codex ให้ ChatGPT Clone และแก้ไขโค้ด

Codex เป็นเครื่องมือสำหรับทำงานกับโค้ด สามารถอ่าน Repository แก้ไขไฟล์ และรันทดสอบได้ ความสามารถในการใช้ Codex Cloud ขึ้นอยู่กับแพ็กเกจและการเปิดใช้งานของบัญชี ส่วน Codex CLI และส่วนขยาย IDE ใช้งานได้ตามสิทธิ์และโควตาของแพ็กเกจ

1. เปิด ChatGPT แล้วเลือก **Codex** (หรือเปิด Codex บนเว็บ/เดสก์ท็อป/IDE ที่รองรับ)
2. เข้าสู่ระบบด้วยบัญชี ChatGPT
3. เชื่อมต่อบัญชี GitHub เมื่อระบบร้องขอ และอนุญาต Repository `teesoftwareai/happynewyear2027`
4. หากใช้ Codex Cloud ให้สร้างหรือเลือก Environment แล้วเลือก Repository นี้ จากนั้นเตรียม Environment ตามคำแนะนำบนหน้าจอ
5. สั่งงาน Codex เช่น

```text
Clone และเปิด Repository teesoftwareai/happynewyear2027
ตรวจสอบ README.md และ package.json ก่อน
ติดตั้ง dependencies และรัน build เพื่อตรวจสอบโปรเจกต์
อย่าแก้ไขหรือ Push โค้ดโดยไม่ได้รับอนุญาตจากฉัน
```

6. เมื่อต้องการแก้ไข ให้ระบุสิ่งที่ต้องการอย่างชัดเจน เช่น

```text
ปรับสี LINE Flex Message ให้ตรงกับเทมเพลตที่ผู้ใช้เลือก
ตรวจสอบ TypeScript และ npm run build
สรุปไฟล์ที่แก้และผลทดสอบให้ฉันตรวจสอบก่อน
ยังไม่ต้อง Push จนกว่าฉันจะอนุมัติ
```

7. ตรวจสอบ Diff/การเปลี่ยนแปลงและผลทดสอบทุกครั้งก่อนอนุมัติ Commit หรือ Push กลับ GitHub

### C. Clone ลงเครื่อง Windows แล้วให้ ChatGPT/Codex ช่วยพัฒนา

หากต้องการเก็บไฟล์โปรเจกต์ไว้ในคอมพิวเตอร์ ให้ติดตั้งโปรแกรมเหล่านี้ก่อน:

- **Git for Windows:** https://git-scm.com/download/win
- **Visual Studio Code:** https://code.visualstudio.com/
- **Node.js 20.9 หรือใหม่กว่า:** https://nodejs.org/

เปิด PowerShell หรือ Terminal แล้วรันคำสั่ง:

```powershell
git clone https://github.com/teesoftwareai/happynewyear2027.git
cd happynewyear2027
code .
```

จากนั้นติดตั้งแพ็กเกจและเริ่มระบบ:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

เปิดเว็บทดสอบที่ http://localhost:3000

หากต้องการให้ Codex ทำงานกับไฟล์ในเครื่อง ให้เปิดโฟลเดอร์ `happynewyear2027` ด้วย Codex หรือส่วนขยาย Codex ใน IDE แล้วสั่งให้ตรวจสอบและแก้ไขโปรเจกต์ในโฟลเดอร์นี้

### D. ส่งการเปลี่ยนแปลงกลับ GitHub

หลังตรวจสอบโค้ดและทดสอบผ่านแล้ว สามารถส่งขึ้น GitHub ด้วยคำสั่ง:

```powershell
git status
git add .
git commit -m "Describe your changes"
git push origin main
```

หากเป็นการ Push ครั้งแรกและ Git แจ้งให้ตั้งค่า upstream ให้ใช้:

```powershell
git push -u origin main
```

เมื่อ Push เข้า Branch `main` แล้ว Vercel จะเริ่ม Deploy อัตโนมัติ หากเปิด Auto Deploy และเชื่อม Repository นี้ไว้แล้ว

**ข้อควรระวัง**
- ห้ามส่งไฟล์ `.env.local`, API key, Channel secret, access token หรือรหัสผ่านขึ้น GitHub
- ตรวจสอบ `git diff` และผล `npm run build` ก่อน Commit/Push
- หากต้องการทดลองแก้ไขโดยไม่กระทบ Branch หลัก ให้สร้าง Branch ใหม่ก่อนทำงาน
- การเชื่อม GitHub ใน ChatGPT และการเชื่อม GitHub ใน Codex อาจเป็นขั้นตอนแยกกัน ต้องอนุญาต Repository ให้ตรงกับเครื่องมือที่ใช้งาน
- เมนูและความสามารถอาจต่างกันตามแพ็กเกจ ภูมิภาค และการตั้งค่า Workspace

## Deploy ขึ้นเว็บไซต์ด้วย Vercel (วิธีแนะนำ)

โปรเจกต์นี้ออกแบบให้เผยแพร่บน **Vercel** โดยเชื่อมต่อกับ GitHub เพื่อให้ Vercel Build และ Deploy ให้อัตโนมัติทุกครั้งที่ Push โค้ดขึ้น Branch `main` ไม่จำเป็นต้องตั้งค่าเซิร์ฟเวอร์เอง

### ขั้นตอน Deploy ครั้งแรก
1. Push โปรเจกต์ขึ้น GitHub ที่ `https://github.com/teesoftwareai/happynewyear2027`
2. เข้า [Vercel Dashboard](https://vercel.com/dashboard) แล้วเลือก **Add New → Project**
3. Import Repository `teesoftwareai/happynewyear2027` และอนุญาตสิทธิ์ GitHub หากระบบร้องขอ
4. ตรวจสอบ Framework Preset ให้เป็น **Next.js** และใช้ค่า Build/Output เริ่มต้นของ Vercel
5. ตั้งค่า Environment Variables ตามหัวข้อ [การตั้งค่า Environment Variables บน Vercel](#การตั้งค่า-environment-variables-บน-vercel)
6. กด **Deploy** แล้วรอจนสถานะ Deployment เป็น Ready
7. คัดลอก Production URL ที่ Vercel สร้างให้ แล้วนำไปตั้งเป็น LIFF Endpoint URL ใน LINE Developers Console
8. เปิด Production URL ผ่านแอป LINE บนมือถือ ทดสอบ Login โปรไฟล์ และส่งการ์ดด้วย Share Target Picker

### การ Deploy ครั้งถัดไป
เมื่อเชื่อม GitHub สำเร็จแล้ว เพียง Push หรือ Merge โค้ดเข้า Branch `main` Vercel จะเริ่ม Build และ Deploy ให้อัตโนมัติ ตรวจสอบผลได้ที่ Vercel Dashboard → โปรเจกต์ → Deployments หาก Build ไม่ผ่าน ให้เปิดรายการ Deployment นั้นเพื่อดู Build Logs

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
8. **ต้องเลือก Scope `profile`** เพื่อให้ LIFF อ่านชื่อและรูปโปรไฟล์ของผู้ส่งได้ ไม่จำเป็นต้องเปิด `openid` สำหรับฟีเจอร์นี้
9. เปิดการใช้งาน **shareTargetPicker** ใน LIFF tab และยอมรับ **Agreement Regarding Use of Information** ตามหน้าจอของ LINE Developers Console
10. กดบันทึก แล้วคัดลอก **LIFF ID** ซึ่งมีรูปแบบคล้าย `1234567890-AbCdEfGh`

สำคัญ: Share Target Picker ต้องเปิดใช้งานใน Console และผู้ใช้ต้อง Login แล้ว หาก `liff.isApiAvailable('shareTargetPicker')` แจ้งว่าไม่พร้อม ระบบจะใช้ Web Share หรือคัดลอกข้อความแทน

## 4. ตั้งค่า Environment Variables บน Vercel

ไปที่ Vercel Dashboard → เลือกโปรเจกต์ → **Settings → Environment Variables** แล้วเพิ่มค่าต่อไปนี้ โดยเลือก Environment เป็น Production (และ Preview/Development หากต้องการใช้ในสภาพแวดล้อมเหล่านั้น)

```env
NEXT_PUBLIC_LIFF_ID=1656032875-ak7bogVj
NEXT_PUBLIC_APP_URL=https://<โดเมน-production-ของคุณ>
```

`NEXT_PUBLIC_LIFF_ID` มีค่า LIFF ID สำรองในโค้ดอยู่แล้ว แต่แนะนำให้กำหนดค่านี้ใน Vercel ให้ตรงกับ LIFF app ที่ตั้งค่าไว้ใน LINE Developers Console เพื่อให้ตรวจสอบ Login และโปรไฟล์ได้ถูกต้อง

`NEXT_PUBLIC_APP_URL` ให้แทน `<โดเมน-production-ของคุณ>` ด้วย URL จริงที่ Vercel ออกให้ เช่น `https://ชื่อโปรเจกต์.vercel.app` ห้ามใส่วงเล็บมุมในค่าจริง

หากรันทดสอบในเครื่อง ให้สร้าง/แก้ไขไฟล์ `.env.local` ที่ root ของโปรเจกต์:
```env
NEXT_PUBLIC_LIFF_ID=1656032875-ak7bogVj
NEXT_PUBLIC_APP_URL=https://happynewyear2027.vercel.app
```
- `NEXT_PUBLIC_LIFF_ID`: LIFF ID จากขั้นตอนก่อนหน้า
- `NEXT_PUBLIC_APP_URL`: URL จริงของเว็บไซต์ ใช้เป็นลิงก์แนบไปกับข้อความแชร์
- ห้ามใส่ Channel secret, access token หรือรหัสลับใด ๆ ในตัวแปรที่ขึ้นต้นด้วย `NEXT_PUBLIC_`

ระบบมี LIFF ID สำรองสำหรับเริ่มต้น แต่การใช้งานจริงควรตั้งค่า LIFF ID ให้ตรงกับ LIFF app ใน LINE Developers Console และตรวจสอบให้ LIFF Endpoint URL ตรงกับ Production URL ของ Vercel

หลังแก้ `.env.local` ให้หยุด dev server แล้วรัน `npm run dev` ใหม่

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
- **โปรไฟล์ LINE ไม่ผ่านการตรวจสอบ:** ตรวจสอบ `NEXT_PUBLIC_LIFF_ID` ใน Vercel ว่าตรงกับ LIFF ID ใน LINE Developers Console และตรวจสอบ Scope `profile` กับ LIFF Endpoint URL จากนั้น Redeploy
- **แชร์จาก Browser ไม่ได้:** ใช้ปุ่มคัดลอกข้อความ แล้วนำไปวางใน LINE
- **ลิงก์ที่ส่งไม่ตรงโดเมน:** ตรวจสอบ `NEXT_PUBLIC_APP_URL` และ LIFF Endpoint URL
- **เปลี่ยน Environment Variables แล้วไม่เปลี่ยน:** กด Redeploy ใน Vercel เพื่อให้ Build ใหม่อ่านค่า Environment Variables ล่าสุด

## หมายเหตุเรื่องรูปภาพใน LINE Flex Message
รูปภาพหลักที่ใช้แสดงในการ์ด LINE Flex Message กำหนดเป็น URL สาธารณะผ่าน HTTPS ดังนี้:

[https://iili.io/YSeuT2Ar.jpg](https://iili.io/YSeuT2Ar.jpg)

หากรูปไม่แสดง ให้ตรวจสอบว่า URL เปิดได้จากอินเทอร์เน็ตโดยไม่ต้อง Login และ LINE สามารถเรียกดูรูปได้

## หมายเหตุการ Deploy
- Production แนะนำให้ Deploy ผ่าน Vercel โดยเชื่อม GitHub repository นี้
- เมื่อ Push โค้ดไปยัง Branch ที่เชื่อมกับ Vercel ระบบจะ Build และ Deploy อัตโนมัติ (หากเปิด Auto Deploy)
- หลังแก้ไข Environment Variables ใน Vercel ต้อง Redeploy เพื่อให้ค่าใหม่มีผล
- หลัง Deploy ให้ตรวจสอบ LIFF Endpoint URL ใน LINE Developers Console ว่าตรงกับ Production URL ของ Vercel
- หน้าเว็บจะตรวจสอบการ Login LINE และแสดงโปรไฟล์ก่อนเปิดให้แชร์การ์ด หากยังไม่ Login ให้ดำเนินการ Login ก่อน

พัฒนาโดย **ครบเครื่องเรื่องไอที**