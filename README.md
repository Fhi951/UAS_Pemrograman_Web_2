# AutoParts - Full-Stack Web Application (UAS Pemrograman Web 2)

Aplikasi Full-Stack Web hasil rebuild dari aplikasi mobile (Flutter) yang berfungsi sebagai **Katalog & Manajemen Spare Part Performa Tinggi Otomotif**. Website ini dirancang dengan gaya *dark automotive* modern, dinamis, responsive, serta memiliki dashboard admin lengkap dan REST API yang solid.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React.js + Vite
- **Styling**: Tailwind CSS (v4)
- **Routing**: React Router DOM (v6)
- **HTTP Client**: Axios
- **Notification**: React Hot Toast
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database ORM**: Prisma ORM
- **Database Engine**: PostgreSQL
- **Authentication**: JWT (JSON Web Token) & Bcryptjs (Password Hashing)
- **Image Upload**: Multer

---

## 📂 Project Structure

```text
UAS_Pemrograman_Web_2/
├── frontend/             # Aplikasi Client (React + Vite)
│   ├── src/
│   │   ├── assets/       # Aset gambar & icon (diambil dari Flutter)
│   │   ├── components/   # Reusable UI Components (Navbar, Footer, dsb)
│   │   ├── context/      # Context API (AuthContext)
│   │   ├── layouts/      # Layout wrapper (Public & Admin)
│   │   ├── pages/        # Halaman publik (Home, Shop, Gallery, dsb)
│   │   │   └── admin/    # Halaman dashboard CRUD admin
│   │   └── services/     # Service Layer / API integrations
│   └── index.html
│
├── backend/              # REST API Server (Node.js + Express)
│   ├── controllers/      # Logika controller (Auth, Product, Category, Message)
│   ├── middleware/       # Autentikasi JWT, role checking, & upload multer
│   ├── prisma/           # Schema database & script seeding
│   ├── routes/           # Endpoint routing API
│   ├── uploads/          # Folder penyimpanan file gambar produk
│   └── utils/            # Utilities (JWT generator)
│
└── README.md
```

---

## 🚀 Cara Setup dan Menjalankan Project

### 1. Prasyarat (Prerequisites)
Pastikan Anda sudah menginstal:
- Node.js (v18+)
- PostgreSQL (aktif berjalan di komputer lokal atau cloud)

### 2. Setup Database & Backend
1. Buka folder `backend`:
   ```bash
   cd backend
   ```
2. Salin file konfigurasi environment:
   ```bash
   cp .env.example .env
   ```
3. Sesuaikan URL PostgreSQL di file `.env` jika diperlukan:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/nama_database"
   ```
4. Jalankan migrasi Prisma untuk membuat tabel di PostgreSQL:
   ```bash
   npx prisma migrate dev --name init
   ```
5. Jalankan seeder untuk mengisi data awal (kategori, produk original Flutter, & akun default):
   ```bash
   npm run seed
   ```
6. Jalankan server backend dalam mode development:
   ```bash
   npm run dev
   ```
   *Backend akan berjalan di port `5000` (http://localhost:5000).*

### 3. Setup Frontend
1. Buka terminal baru dan masuk ke folder `frontend`:
   ```bash
   cd frontend
   ```
2. Jalankan server frontend dalam mode development:
   ```bash
   npm run dev
   ```
   *Frontend akan berjalan di port `5173` (http://localhost:5173).*

---

## 🔑 Akun Uji Coba Default (Seeded Accounts)

Setelah menjalankan `npm run seed`, Anda dapat login menggunakan akun berikut:

| Peran (Role) | Email | Password | Hak Akses |
|---|---|---|---|
| **Admin** | `admin@autoparts.com` | `admin123` | CRUD Produk, CRUD Kategori, Lihat & Hapus Pesan, Akses Dashboard |
| **User** | `user@autoparts.com` | `user123` | Melihat Produk, Menambahkan ke Cart, Mengirim Pesan Kontak |

---

## 📌 Fitur Utama Website
1. **Landing Page Modern**: Dilengkapi dengan Slider Hero interaktif yang menampilkan asset mobil sport legendaris dari aplikasi Flutter.
2. **Catalog & Cart**: Pengunjung dapat mencari, memfilter berdasarkan kategori, dan mensimulasikan checkout produk.
3. **Contact Us dengan 2 Tipe Form**: Form Konsultasi & Form Request Maintenance yang datanya disimpan langsung ke PostgreSQL.
4. **JWT Authentication**: Login & registrasi aman dengan enkripsi password menggunakan bcrypt.
5. **Dashboard Admin & Statistik**: Menampilkan rangkuman total produk, kategori, dan pesan masuk.
6. **Sistem CRUD Lengkap**: Pengelolaan produk (beserta upload gambar via Multer) dan pengelolaan kategori.
