# Website Pendaftaran Kursus & Workshop — Jurusan Sistem Informasi Universitas Gunadarma (Region Depok)

Aplikasi web **Front-end** untuk sistem informasi pendaftaran kursus dan workshop berbasis **MERN Stack** yang terintegrasi dengan **Midtrans Payment Gateway**. Proyek ini dikembangkan sebagai bagian dari **Penulisan Ilmiah** di Universitas Gunadarma.

## Identitas Penulisan Ilmiah

| Keterangan | Detail |
| :--- | :--- |
| **Judul** | Pembuatan Website Pendaftaran Kursus dan Workshop Jurusan Sistem Informasi Universitas Gunadarma Region Depok Menggunakan Teknologi MERN Stack |
| **Penulis** | Raihan Priyatna (`11122183`) |
| **Program Studi** | Sistem Informasi — Fakultas Ilmu Komputer dan Teknologi Informasi |
| **Institusi** | Universitas Gunadarma (Jakarta, 2025) |
| **Dosen Pembimbing** | Santi Widianti, Skom., MMSI |
| **Tanggal Sidang / Lulus** | 9 September 2025 |

---

## Tautan Proyek

- **Website (Live):** https://sistem-informasi-course.vercel.app/
- **Dokumentasi API (Swagger):** https://back-end-acara-beta-one.vercel.app/api-docs/
- **Repository Front-end:** https://github.com/Rehanpyt1/front-end
- **Repository Back-end:** https://github.com/Rehanpyt1/back-end-acara

---

## Latar Belakang & Tujuan

Sebelumnya, pendaftaran kursus dan workshop pada akun Instagram `@loket23depok` Universitas Gunadarma masih menggunakan Google Form (melalui Linktree), belum terintegrasi dengan pembayaran online maupun manajemen kuota, serta memerlukan konfirmasi manual dari petugas.

Website ini dibangun untuk:
1. Menyajikan informasi jadwal, lokasi, kuota, dan materi kursus/workshop secara terpusat.
2. Mengintegrasikan pendaftaran peserta dengan pembayaran online (*e-wallet* dan transfer bank) melalui **Midtrans Snap**.
3. Menyediakan bukti pendaftaran digital beserta akses langsung ke grup WhatsApp setelah pembayaran berhasil.

---

## Fitur Utama

### Pengguna (Mahasiswa)
- **Home & Explore:** Menjelajahi kursus/workshop unggulan (*Rekomendasi*), terbaru, pencarian langsung, serta filter berdasarkan kategori, mode pelaksanaan (*Online/Offline*), dan *Featured*.
- **Autentikasi & Profil:** Registrasi akun dengan aktivasi via email, login menggunakan Email/NPM (NextAuth.js), serta pengelolaan profil (*foto profil, data diri, dan ubah password*).
- **Pendaftaran & Transaksi:** Checkout terintegrasi **Midtrans Snap**, riwayat & detail transaksi, bukti pendaftaran digital, serta QR Code / tombol *Join WhatsApp Group*.

### Dashboard Admin
- **Manajemen Konten (CRUD):** Pengelolaan data **Category**, **Course & Ticket/Quota**, serta **Banner**.
- **Monitoring:** Melihat daftar **Users** dan mengelola data **Transactions**.

---

## Teknologi yang Digunakan

- **Framework & Bahasa:** Next.js 15, React 19, TypeScript
- **UI & Styling:** Tailwind CSS, HeroUI (`@heroui/react`), Framer Motion, Swiper, React Icons, `qrcode.react`
- **State, Form & API Client:** TanStack React Query, React Hook Form, Yup, Axios, NextAuth.js
- **Back-end & Layanan Terkait:** Node.js, Express.js, MongoDB Atlas, Midtrans Snap, Cloudinary, Zoho Mail SMTP
- **Deployment:** Vercel

---

## Metode Pengembangan & Pengujian

- **Metode Pengembangan:** *Software Development Life Cycle (SDLC)* — Analisis, Perancangan (Struktur Navigasi, UML: *Use Case*, *Activity*, *Class Diagram*, Skema Database), Implementasi, Pengujian, dan *Deployment*.
- **Metode Pengujian:** *Black Box Testing* untuk memvalidasi seluruh fitur halaman Pengguna dan Admin serta uji kompatibilitas lintas browser (Google Chrome & Microsoft Edge).

---

## Struktur Direktori Utama

```text
src/
├── components/
│   ├── commons/       # Komponen umum (AppShell, PageHead, DropdownAction)
│   ├── layouts/       # Layout Auth, Dashboard Admin/Mahasiswa, Landing Page
│   ├── ui/            # Komponen UI reusable (CardEvent, DataTable, InputFile, Toaster)
│   └── views/         # Tampilan per halaman (Home, Event, DetailEvent, Auth, Mahasiswa, Admin, Payment)
├── config/            # Konfigurasi environment variables
├── constants/         # Konstanta pagination & limit
├── contexts/          # ToasterContext
├── hooks/             # Custom hooks (useChangeUrl, useDebounce, useMediaHandling)
├── libs/axios/        # Axios instance & response interceptor
├── pages/             # Routing Next.js (Pages Router & NextAuth API route)
├── services/          # Integrasi endpoint REST API back-end
├── types/             # Definisi tipe TypeScript
└── utils/             # Helper format mata uang, tanggal, dan className
```

---

## Menjalankan Secara Lokal

1. **Clone repository dan instal dependensi**
   ```bash
   git clone https://github.com/Rehanpyt1/front-end.git
   cd front-end
   npm install
   ```

2. **Buat file `.env.local`** di root proyek:
   ```env
   NEXT_PUBLIC_API_URL=https://back-end-acara-beta-one.vercel.app/api
   NEXT_PUBLIC_MIDTRANS_SNAP_URL=https://app.sandbox.midtrans.com/snap/snap.js
   NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=your_midtrans_client_key
   NEXTAUTH_SECRET=your_nextauth_secret
   ```

3. **Jalankan server development**
   ```bash
   npm run dev
   ```
   Buka http://localhost:3000 di browser.
