# IT Shopping Online - Frontend

## ภาพรวม (Overview)
Frontend Application สำหรับระบบ E-Commerce จำหน่ายอุปกรณ์ไอที พัฒนาด้วย **React 19** และ **TailwindCSS** รองรับการทำงานแบบ Single Page Application (SPA) พร้อม Protected Routes และ Context API

## เทคโนโลยีที่ใช้ (Technology Stack)

### Core Framework
- **React:** 19.0.0
- **React Router DOM:** 7.1.3 - Routing และ Navigation

### HTTP & API
- **Axios:** 1.7.9 - HTTP Client สำหรับเชื่อมต่อ Backend

### Styling & UI
- **TailwindCSS:** 3.4.17 - CSS Framework
- **Lucide React:** 0.474.0 - Icon Library

### Components & Libraries
- **Swiper:** 11.2.2 - Slider/Carousel สำหรับแสดงสินค้า
- **React Data Table:** 7.6.2 - ตารางข้อมูลสำหรับ Admin Dashboard

## โครงสร้างโปรเจค (Project Structure)

```
IT-Shopping-Online-Frontend/
├── src/
│   ├── components/              # React Components (33 ไฟล์)
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ShoppingCart.jsx
│   │   ├── Checkout.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── ... (อื่นๆ)
│   ├── context/                 # React Context
│   │   └── AuthContext.jsx     # การจัดการ Authentication
│   ├── constants/               # Constants และค่าคงที่
│   ├── App.js                   # Main App และ Routing Setup
│   ├── config.js                # API Configuration
│   └── index.js                 # Entry Point
├── public/                      # Static Assets
├── package.json                 # NPM Dependencies
└── tailwind.config.js           # TailwindCSS Configuration
```

## ฟีเจอร์หลัก (Key Features)

### 1. Authentication & Authorization
- เข้าสู่ระบบด้วย JWT Token
- สมัครสมาชิกใหม่
- Protected Routes สำหรับหน้าที่ต้อง Login
- Context API สำหรับจัดการสถานะผู้ใช้

### 2. Product Browsing
- หน้าแรกแสดงสินค้าแนะนำ (For You)
- หน้าสินค้าทั้งหมด (All Products)
- รายละเอียดสินค้าพร้อมรูปภาพและรีวิว
- ระบบค้นหาสินค้า
- กรองตามหมวดหมู่

### 3. Shopping Cart & Checkout
- เพิ่ม/ลบสินค้าในตะกร้า
- ปรับจำนวนสินค้า
- คำนวณยอดรวมอัตโนมัติ
- ระบบชำระเงิน
- เลือกที่อยู่จัดส่ง

### 4. User Account Management
- แก้ไขโปรไฟล์
- ตั้งค่าบัญชี
- ดูประวัติการสั่งซื้อ
- จัดการที่อยู่จัดส่ง
- Wishlist (รายการโปรด)

### 5. Seller Features
- สมัครเป็นผู้ขาย (Seller Form)
- จัดการร้านค้า (My Store)
- เพิ่ม/แก้ไข/ลบสินค้า
- ดูออเดอร์และอัปเดตสถานะจัดส่ง
- หน้าร้านค้าสาธารณะ (Shop Page)

### 6. Admin Dashboard
- Dashboard สถิติภาพรวม
- จัดการผู้ใช้ (แบน/ปลดแบน/ลบ)
- จัดการสินค้าทั้งระบบ (ซ่อน/แสดง)
- อนุมัติ/ปฏิเสธคำขอเป็นผู้ขาย

### 7. Review & Rating System
- ให้คะแนนสินค้า 1-5 ดาว
- เขียนรีวิว
- ดูรีวิวจากผู้ซื้อคนอื่น

## Routes (หน้าเว็บ)

### Public Routes
- `/home` - หน้าแรก
- `/signin` - เข้าสู่ระบบ
- `/signup` - สมัครสมาชิก
- `/for-you` - สินค้าแนะนำ
- `/all-products` - สินค้าทั้งหมด
- `/product-details/:id` - รายละเอียดสินค้า
- `/shop/:sellerId` - หน้าร้านค้า
- `/about` - เกี่ยวกับเรา

### Protected Routes (ต้อง Login)
- `/my-cart` - ตะกร้าสินค้า
- `/checkout` - ชำระเงิน
- `/account/profile` - โปรไฟล์
- `/account/settings` - ตั้งค่า
- `/account/orders` - ประวัติออเดอร์
- `/account/addresses` - ที่อยู่
- `/account/wishlist` - รายการโปรด

### Seller Routes
- `/account/my-store` - จัดการร้าน
- `/account/seller-form` - สมัครผู้ขาย

### Admin Routes
- `/admin` - แดชบอร์ด
- `/admin/users` - จัดการผู้ใช้
- `/admin/products` - จัดการสินค้า
- `/admin/verify-shops` - อนุมัติร้านค้า

### Other
- `/logout` - ออกจากระบบ
- `*` - 404 Not Found

## UI/UX Features

- **Responsive Design:** รองรับทุกขนาดหน้าจอ (Mobile, Tablet, Desktop)
- **TailwindCSS:** Modern และ Customizable Styling
- **Lucide Icons:** Icon Set ที่สวยงาม
- **Swiper Carousel:** Product Slider สำหรับหน้าแรก
- **Skeleton Loading:** Loading States ขณะโหลดข้อมูล
- **Toast Notifications:** แจ้งเตือนผู้ใช้แบบ Real-time
- **Data Tables:** ตารางข้อมูลสำหรับ Admin

## API Configuration

ไฟล์ `config.js` ใช้สำหรับกำหนด Backend URL:

```javascript
const API_URL = 'https://it-shopping-online-system-backend.onrender.com';
```

## การติดตั้งและรัน (Installation)

### ต้องการ
- Node.js (v16 หรือสูงกว่า)
- npm หรือ yarn

### ขั้นตอน

1. Clone repository
2. ติดตั้ง dependencies:
   ```bash
   npm install
   ```
3. ตั้งค่า API URL ในไฟล์ `src/config.js`
4. รันโปรเจค:
   ```bash
   npm start
   ```
5. เปิดเบราว์เซอร์ที่ `http://localhost:3000`

## Production Build

```bash
npm run build
```

ไฟล์ Production จะถูกสร้างในโฟลเดอร์ `build/` พร้อม Deploy

## State Management

### Context API
ใช้ React Context สำหรับจัดการ:
- สถานะการ Login (Authentication)
- ข้อมูลผู้ใช้
- JWT Token Storage

### Local State
ใช้ `useState` และ `useEffect` สำหรับ:
- ข้อมูลสินค้า
- ตะกร้าสินค้า
- Form States

## Security Features

1. **Protected Routes** - Route Guards ป้องกันการเข้าถึงโดยไม่ได้รับอนุญาต
2. **JWT Token** - เก็บใน localStorage และส่งผ่าน Authorization Header
3. **Role-based UI** - แสดงเมนูตาม Role ของผู้ใช้
4. **Secure Forms** - Validation ก่อนส่งข้อมูล

## Performance Optimization

- **Code Splitting** - แยก Bundle ตาม Routes
- **Lazy Loading** - โหลด Components เมื่อต้องการ
- **Image Optimization** - ใช้ภาพขนาดเหมาะสม
- **Caching** - Cache API Responses เมื่อเหมาะสม

---

**Developed by:** [Wintapas]
*Full-Stack Developer*
