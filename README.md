# React Template Starter

README ภาษาไทยสำหรับโค้ดเบสนี้ — เทมเพลต React + Vite + TypeScript พร้อม Tailwind CSS และโครงสร้างที่จัดไว้สำหรับต่อยอด

## คำอธิบายโปรเจค
- โปรเจคนี้เป็นเทมเพลตเริ่มต้นสำหรับงาน SPA ด้วย React, Vite และ TypeScript พร้อม Tailwind CSS
- โครงสร้างถูกจัดแบบแยกฟีเจอร์และคอมโพเนนต์ เพื่อความชัดเจนและขยายได้ง่าย

## คุณสมบัติหลัก
- Vite สำหรับการพัฒนาแบบเร็ว
- React 19 + TypeScript
- Tailwind CSS v4 ผ่าน `@tailwindcss/vite`
- TanStack Router สำหรับจัดการ routing
- TanStack Query สำหรับจัดการสถานะการดึงข้อมูล
- Radix UI primitives สำหรับ UI ที่เข้าถึงได้
- โครงสร้างไฟล์แยก `app`, `components`, `features`, `lib`, `routes`

## เทคโนโลยี
- Bun (แนะนำ >= 1.1)
- Vite
- React
- TypeScript
- Tailwind CSS

## เริ่มต้น (Quick Start)
1. ติดตั้ง dependencies (แนะนำใช้ Bun)

```bash
bun install
# ทางเลือก
npm install
```

2. รันเซิร์ฟเวอร์สำหรับพัฒนา

```bash
bun run dev
# หรือ npm run dev
```

3. สร้างไฟล์สำหรับ production

```bash
bun run build
# หรือ npm run build
```

4. พรีวิว build (หลังจาก `build` เสร็จ)

```bash
bun run preview
# หรือ npm run preview
```

หมายเหตุ: สคริปต์ข้างต้นอ้างอิงจาก `package.json` ของโปรเจคนี้

## สคริปต์ที่มีให้ใช้งาน
- `dev` — รัน dev server
- `build` — สร้าง production build (`tsc -b` + `vite build`)
- `preview` — พรีวิว build
- `lint` — ตรวจ ESLint
- `typecheck` — ตรวจ type ด้วย `tsc -b`

## โครงสร้างโปรเจค (สรุป)
- `index.html` — entry HTML
- `vite.config.ts` — การตั้งค่า Vite + aliases
- `src/main.tsx` — entry ของแอป
- `src/router.tsx` — กำหนดเส้นทางของแอป (TanStack Router)
- `src/app/` — ผู้ให้บริการระดับแอป (`AppProviders.tsx`)
- `src/components/` — คอมโพเนนต์ทั่วไป (UI primitives, loaders, toggles)
- `src/features/` — ฟีเจอร์ตามโดเมน (ตัวอย่าง: `home`)
- `src/lib/` — ไลบรารีภายใน เช่น `queryClient.ts`, `utils.ts`
- `src/routes/` — หน้า (route-based) ของแอป
- `src/styles/globals.css` — สไตล์ระดับแอป (Tailwind entry)
- `src/types/` — type และ interface ที่ใช้ร่วมกัน
- `public/` — ไฟล์ static
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` — การตั้งค่า TypeScript
- `tailwind.config.js` — การตั้งค่า Tailwind
- `eslint.config.js` — การตั้งค่า ESLint

## Path aliases
- `@/` → `src/`
- `~components/` → `src/components/`
- `~features/` → `src/features/`
- `~types/` → `src/types/`

## หมายเหตุการพัฒนา
- หากเพิ่มไลบรารีใหม่ ให้ตรวจสอบการตั้งค่า TypeScript และ Tailwind (ถ้าต้องเพิ่มสไตล์)
- ถ้าต้องการเรียกใช้งาน API ฝั่ง client ให้ดูตัวอย่างใน `src/features/home/api/homeApi.ts`
- การจัดการสถานะการเรียกข้อมูลตัวอย่างอยู่ใน `src/features/home/hooks/useHomeData.ts`

## วิธีร่วมพัฒนา (Contributing)
- Fork แล้วทำ branch ใหม่
- ทำการทดสอบและ lint ก่อนส่ง PR
- อธิบายสิ่งที่เปลี่ยนใน PR description

## ใบอนุญาต
- เพิ่มไฟล์ `LICENSE` ตามต้องการ (เช่น MIT)
