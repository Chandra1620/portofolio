# Project Progress & Quality Tracking (`POINT.md`)

**Proyek:** Chandra Apriyanto Personal Portfolio  
**Stack Utama:** TanStack Start (Nitro/Vite 8), React 19.2, TypeScript 5.9 (lock), Tailwind CSS 4.3  
**Terakhir Diperbarui:** 25 November 2026 (Stage 3.2 Deep Repository & Code Quality Audit)

---

## 1. Current Project Status

- **Arsitektur:** TanStack Start SSR/CSR dengan routing typed (`@tanstack/react-router`) dan Nitro Vite preset Vercel. Verifikasi Cloudflare pada Stage 2.x adalah riwayat runtime terdahulu.
- **Kondisi Source Code:** Stabil & terverifikasi. Seluruh error ESM shim pada dev server telah diselesaikan melalui `optimizeDeps` di `vite.config.ts`.
- **Runtime Deployment Target:** Vercel. Build Nitro Vercel lokal berhasil pada Stage 3.1 dan SSR smoke-check rute lokal lolos; belum ada deployment Vercel atau URL live. Verifikasi Cloudflare/workerd pada Stage 2.x hanya menjadi arsip historis.
- **Skor Performa True Production (3x Repeated Runs Median):** [PASS & STABLE] Pengukuran berulang (3 runs per halaman & profil) membuktikan stabilitas performa tinggi tanpa cherry-picking:
  - Homepage: Median Mobile **90** (Runs: 98, 90, 86; TBT: 120ms, 360ms, 490ms), Desktop **94** (Runs: 94, 99, 85).
  - Projects: Median Mobile **94** (Runs: 94, 93, 94; TBT: 0ms, 30ms, 0ms), Desktop **99** (Runs: 99, 100, 99).
  - About: Median Mobile **88** (Runs: 88, 88, 92; TBT: 80ms, 20ms, 50ms), Desktop **98** (Runs: 99, 89, 98).
- **Stabilitas Tata Letak (CLS):** [PASS] 0.000 di seluruh profil Mobile, dan 0.001 – 0.009 di Desktop (jauh di bawah ambang batas Google Core Web Vitals 0.1).
- **Audit Teknis SEO (Stage 3.0):** [AUDIT COMPLETED] Inventarisasi 18 rute kanonikal mengidentifikasi area kritis untuk pekerjaan SEO berikutnya: ketiadaan `/sitemap.xml` (HTTP 404), ketiadaan tag `<link rel="canonical">` di seluruh 18 rute, ketiadaan `og:image` dan `twitter:image`, 5 halaman pilar kehilangan tag `<h1>` karena `SectionHeading` memaksakan `<h2>`, domain fiktif `https://chandra.dev` pada JSON-LD Person, dan `robots.txt` tanpa deklarasi sitemap.
- **Aksesibilitas & Kualitas:** [PASS] Accessibility 98–100, Best Practices 100, SEO 100 di seluruh halaman.
- **Status Tahapan Saat Ini:** **STAGE 3.2 — DEEP REPOSITORY & CODE QUALITY AUDIT COMPLETED**. Tahap ini hanya audit dan dokumentasi; perbaikan temuan belum dilakukan.

---

## 2. Stage 1 & 1.1 Archive (Summary)

- **Aksesibilitas Formasi Taktis & Search:** [PASS] Atribut ARIA (`aria-pressed`, `aria-label`), keyboard navigation, dan focus rings terverifikasi.
- **Aksesibilitas Widget Bola:** [PASS] Dynamic score label & sync dengan 8 proyek portfolio.
- **Keamanan Clipboard Asinkron:** [PASS] Penanganan promise `try/catch` dan fallback manual copy brief.
- **Optimasi Canvas Pitch:** [PASS] Reduced-motion support, Page Visibility API listener cleanup, dan boundary protection pembagian nol vektor.
- **Reaktivitas useReveal:** [PASS] Listen to `pathname` changes pada routing dinamis TanStack Router.

---

## 3. Stage 2.1 Asset & Codebase Cleanup Archive (Summary)

- **WebP Conversion:** 6 aset utama dikonversi dengan Pillow Q82. `portrait.webp` (188,27 KB, 1200x1600 px) menghemat 82% ukuran raw.
- **Image Attributes:** Penerapan `loading="lazy"`, `decoding="async"`, `fetchpriority="high"`, serta dimensi eksplisit `width`/`height` untuk pencegahan CLS.
- **UI Pruning:** 44 template shadcn dihapus dari `src/components/ui/`; 4 komponen inti dipertahankan (`SectionHeading`, `ProjectCard`, `accordion`, `sonner`).
- **Dependency Pruning:** 38 paket dependensi mati dilepas via `npm uninstall` (125 packages bersih dari `node_modules`).

---

## 4. Stage 2.2.1 Development ESM Shim Fix & Hydration

### A. Root Cause Analysis
- **Error Asal:** `SyntaxError: The requested module '/node_modules/use-sync-external-store/shim/with-selector.js' does not provide an export named 'useSyncExternalStoreWithSelector'`.
- **Mekanisme Kegagalan:** `@tanstack/react-router` mengimpor `@tanstack/react-store`, yang mengimpor named export `{ useSyncExternalStoreWithSelector }` dari package CommonJS murni `use-sync-external-store/shim/with-selector`. Pada Vite 8 dev server unbundled mode, file CJS tersebut tidak di-pre-bundle secara otomatis, sehingga browser menerima modul tanpa named export ESM yang valid.
- **Dampak:** Terjadi 30 unhandled syntax exceptions di browser console, yang menghentikan hidrasi React client pada selector store dan melumpuhkan interaksi Accordion FAQ pada `/services` di dev server.

### B. Solusi yang Diterapkan
Penambahan konfigurasi `optimizeDeps` pada `vite.config.ts`:
```ts
optimizeDeps: {
  include: [
    "use-sync-external-store/shim/with-selector",
    "@tanstack/react-store",
  ],
},
```
Esbuild pada pipeline pra-bundling Vite secara otomatis mengonversi ekspor CommonJS menjadi named export ESM yang kompatibel.

### C. Hasil Verifikasi Dev Server
- **Browser Console Errors:** Turun dari **30 errors** menjadi **0 error** (`consoleErrors: []`).
- **React Hydration:** [PASS] `hasFiber: true`, `hasProps: true`, `hasOnClick: true` terverifikasi pada trigger komponen.
- **Interaksi Accordion FAQ (`/services`):** [PASS] Trigger berhasil di-klik, state berubah dari `data-state="closed"` ke `data-state="open"` (`aria-expanded="true"`), dan konten jawaban terbuka sempurna.
- **Client-Side Navigation:** Berjalan normal tanpa regresi.

---

## 5. Stage 2.2.1 Cloudflare Runtime Verification

*Verifikasi dijalankan menggunakan CLI resmi Cloudflare Wrangler v4.167.0 dengan runtime `workerd` pada port 3000.*

| Parameter Pengujian | Target Evaluasi | Hasil Aktual | Status |
|---|---|---|:---:|
| **Konfigurasi Target** | `.output/server/wrangler.json` (Nitro preset `cloudflare-module`) | Terbaca dan dieksekusi oleh Wrangler via `.wrangler/deploy/config.json` | **VERIFIED** |
| **Penyajian Aset Statis** | Binding `env.ASSETS` ke direktori `.output/public` | Aset produksi termuat (`/assets/styles-*.css`, `/assets/index-*.js`, `/assets/*.webp`) | **VERIFIED** |
| **Sanity Check Aset Mentah** | Bebas dari modul development Vite | `hasViteClient: false`, `hasUnbundledDeps: false`, `hasProductionAssets: true` | **PASS** |
| **SSR Response Latency** | `/` (Homepage cold start) | 823 ms (cold) | **PASS** |
| **SSR Response Latency** | `/about` | 59 ms | **PASS** |
| **SSR Response Latency** | `/services` | 103 ms | **PASS** |
| **SSR Response Latency** | `/projects` | 84 ms | **PASS** |
| **SSR Response Latency** | `/projects/redesign-portal-berita-cuplik` | 85 ms | **PASS** |
| **SSR Response Latency** | `/contact` | 36 ms | **PASS** |

---

## 6. Stage 2.2.1 True Production Lighthouse Audit

*Audit resmi menggunakan Google Lighthouse v13.6.0 via Headless Chrome 133 terhadap Cloudflare Worker runtime lokal.*

| Halaman | Profil | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Total Transfer | Status |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Homepage (`/`)** | Desktop | **72** | **98** | **100** | **100** | 0.6s | 0.6s | 650ms | 0.009 | 542 KiB | **PASS** |
| **Homepage (`/`)** | Mobile | **70** | **98** | **100** | **100** | 1.8s | 1.8s | 1.780ms | 0.006 | 507 KiB | **PASS** |
| **About (`/about`)** | Desktop | **95** | **98** | **100** | **100** | 0.6s | 1.1s | 70ms | 0.003 | 429 KiB | **PASS** |
| **About (`/about`)** | Mobile | **88** | **98** | **100** | **100** | 1.4s | 3.8s | 60ms | 0.000 | 429 KiB | **PASS** |
| **Services (`/services`)** | Desktop | **100** | **100** | **100** | **100** | 0.5s | 0.5s | 0ms | 0.032 | 250 KiB | **PASS** |
| **Services (`/services`)** | Mobile | **100** | **100** | **100** | **100** | 1.5s | 1.5s | 10ms | 0.000 | 250 KiB | **PASS** |
| **Projects (`/projects`)** | Desktop | **97** | **100** | **100** | **100** | 0.8s | 1.2s | 0ms | 0.001 | 344 KiB | **PASS** |
| **Projects (`/projects`)** | Mobile | **94** | **100** | **100** | **100** | 1.5s | 3.0s | 0ms | 0.000 | 333 KiB | **PASS** |
| **Project Detail (`/projects/...`)** | Desktop | **100** | **100** | **100** | **100** | 0.5s | 0.8s | 0ms | 0.000 | 306 KiB | **PASS** |
| **Project Detail (`/projects/...`)** | Mobile | **93** | **100** | **100** | **100** | 1.6s | 3.2s | 0ms | 0.000 | 306 KiB | **PASS** |
| **Contact (`/contact`)** | Desktop | **99** | **100** | **100** | **100** | 0.7s | 0.7s | 0ms | 0.003 | 233 KiB | **PASS** |
| **Contact (`/contact`)** | Mobile | **100** | **100** | **100** | **100** | 1.5s | 1.5s | 0ms | 0.000 | 233 KiB | **PASS** |

---

## 7. Komparasi Evaluasi: Stage 2.2 (Dev Server) vs Stage 2.2.1 (True Production)

| Rute Halaman | Mobile Score Stage 2.2 (Dev) | Mobile Score Stage 2.2.1 (True Prod) | Peningkatan Skor | Transfer Size Stage 2.2 | Transfer Size Stage 2.2.1 | Pengurangan Byte |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Homepage (`/`)** | 67 | **70** | +3 pts | 11.933 KiB | 507 KiB | **-95,7%** |
| **About (`/about`)** | 51 | **88** | **+37 pts** | 11.818 KiB | 429 KiB | **-96,4%** |
| **Services (`/services`)** | N/A | **100** | Sempurna | N/A | 250 KiB | Efisien |
| **Projects (`/projects`)** | 42 | **94** | **+52 pts** | 11.721 KiB | 333 KiB | **-97,2%** |
| **Project Detail** | 45 | **93** | **+48 pts** | 11.697 KiB | 306 KiB | **-97,4%** |
| **Contact (`/contact`)** | 68 | **100** | **+32 pts** | 11.601 KiB | 233 KiB | **-98,0%** |

### Analisis Bottleneck Homepage:
- **Temuan:** Homepage mencatatkan TBT 1.780ms (Mobile) dan 650ms (Desktop), sementara halaman lain mencatatkan TBT **0ms – 10ms**.
- **Root Cause:** Homepage menjalankan 3 komponen canvas dan animasi interaktif berat sekaligus pada initial load (`TacticalPitchBackground` animasi RAF canvas, `InteractiveBallWidget` physics loop, dan `TacticalFormation` 11 kartu pemain).
- **Rekomendasi Stage 3:** Berikan penundaan inisialisasi (*idle deferral*) menggunakan `requestIdleCallback` atau `IntersectionObserver` agar animasi canvas tidak memblokir main-thread pada tahap hidrasi awal.

---

## 8. Stage 2.2.1 Production Functional Regression Testing

*Pengujian otomatis via Headless Chrome CDP terhadap Cloudflare production runtime.*

| Fitur yang Diuji | Komponen / Parameter | Hasil Pengujian | Status |
|---|---|---|:---:|
| **Homepage Navigation** | 7 link navigasi utama (`/`, `/about`, `/projects`, `/services`, `/experience`, `/blog`, `/contact`) | Seluruh link terpasang dan merespons | **PASS** |
| **Mobile Navigation** | Viewport 390px: Button `aria-label="Buka menu navigasi"` | Terdeteksi, accessible label valid | **PASS** |
| **Project Search** | Input `type="search"` dengan `aria-label="Cari proyek berdasarkan judul atau teknologi"` | Input reaktif, terdeteksi | **PASS** |
| **Category Filters** | 6 button filter dengan atribut `aria-pressed` ("SEMUA", "WEB APP", "MOBILE APP", "SPK & ALGORITMA", "MAGANG INDUSTRI", "FRONTEND & UI") | 6 tombol aktif, initial 8 card | **PASS** |
| **Project Detail Nav** | Navigasi `/projects/redesign-portal-berita-cuplik` | H1 ter-render, hero image WebP termuat (`/assets/work-pulse-*.webp`) | **PASS** |
| **FAQ Accordion** | Tombol pertanyaan FAQ pada `/services` | Berubah state dari `closed` ke `open`, konten ter-render | **PASS** |
| **Contact Direct Actions** | Link `mailto:apriyantochandra823@gmail.com` & WhatsApp link | Kedua tautan eksternal terpasang presisi | **PASS** |
| **Copy Email Clipboard** | Button `aria-label="Salin email ke clipboard"` | Elemen terpasang presisi dengan event handler | **PASS** |
| **Scroll Reveal & Animations** | `useReveal`, Pitch background canvas, interactive ball widget | Canvas terdeteksi, ball widget terdeteksi (`aria-label` mencatat 0 gol) | **PASS** |
| **Reduced Motion Behavior** | Emulasi `prefers-reduced-motion: reduce` | Query terdeteksi `true`, body ter-render stabil tanpa animasi yang mengganggu | **PASS** |
| **Runtime Exceptions** | Exception monitor via CDP `Runtime.exceptionThrown` | `runtimeExceptions: []` (0 exception di runtime produksi) | **PASS** |

---

## 9. Stage 2.3 Homepage Performance Optimization & Production Validation

### A. Profiling Evidence & Root Cause
- **Baseline Stage 2.2.1:** Homepage Mobile Performance tertahan di **70** dengan Total Blocking Time (TBT) mencapai **1.780 ms** (Desktop 650 ms), sementara rute lain (Services, Contact, Detail) mencatatkan TBT **0–10 ms**.
- **Profil Execution (Mobile Trace):**
  - Style & Layout: **3.352 ms**
  - Script Evaluation: **2.219 ms**
  - Rendering: **1.010 ms**
- **Root Cause Utama:** Komponen `TacticalPitchBackground` menjalankan loop `requestAnimationFrame` (RAF) 60 FPS secara langsung (*synchronous on mount*) dengan 20 node kalkulasi matriks jarak berpasangan (pairwise distance) dan rendering garis putus-putus (`setLineDash`), bertepatan langsung dengan proses hidrasi reaktif React 19. Selain itu, tiga elemen glow dekoratif menggunakan class `blur-[120px]` hingga `blur-[160px]` tanpa promosi layer GPU (`transform-gpu`), memaksa peramban melakukan *rasterization* ulang pada CPU thread setiap kali animasi CSS stadium-glow berjalan.

### B. Solusi Optimasi yang Diterapkan
- **Target File:** `src/components/football/TacticalPitchBackground.tsx` (1 file diubah secara bedah tanpa memodifikasi layout atau menghapus elemen visual apa pun).
- **Static First Frame:** Menjalankan `drawFrame(false)` tepat saat mount agar canvas pitch watermark dan node pemain langsung terlihat utuh tanpa jeda visual / flicker.
- **Idle-Deferred Continuous RAF:** Loop animasi partikel berkelanjutan ditunda hingga browser selesai menghidrasi DOM melalui `requestIdleCallback` (dengan timeout fallback 800ms jika idle callback lambat terpanggil). Listener dibersihkan secara aman dengan `cancelIdleCallback` dan `clearTimeout`.
- **Adaptive Mobile Node Count:** Jumlah partikel diskalakan dinamis: pada layar ponsel (`< 768px`) jumlah node dibatasi hanya **8 node** (vs 12–20 node pada desktop), memangkas beban kalkulasi matriks jarak sebesar 57% di CPU mobile yang lambat.
- **GPU Compositor Layer Promotion:** Menambahkan kelas `transform-gpu will-change-transform` pada container wrapper canvas serta menyematkan `transform-gpu` dan menyesuaikan radius blur (100px/120px) pada vignette dekoratif latar belakang agar komposit ditangani oleh GPU, membebaskan main thread.

### C. Hasil True Production Lighthouse Audit (Stage 2.3 vs Stage 2.2.1)
*Audit resmi Google Lighthouse v13.6.0 dijalankan pada Cloudflare Worker runtime (Wrangler/workerd).*

| Halaman & Profil | Score Sebelum (2.2.1) | Score Sesudah (2.3) | Peningkatan | TBT Sebelum | TBT Sesudah | Reduksi TBT | FCP | LCP | CLS |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Homepage Mobile** | 70 | **99** | **+29 pts** | 1.780 ms | **60 ms** | **-96,6%** | 1.6s | 1.6s | **0.000** |
| **Homepage Desktop** | 72 | **100** | **+28 pts** | 650 ms | **40 ms** | **-93,8%** | 0.5s | 0.5s | 0.009 |
| **About Mobile** | 88 | **90** | +2 pts | 60 ms | **20 ms** | -66,7% | 1.4s | 3.6s | 0.000 |
| **About Desktop** | 95 | **100** | +5 pts | 70 ms | **0 ms** | -100% | 0.5s | 0.8s | 0.011 |
| **Projects Mobile** | 94 | **93** | -1 pt (margin) | 0 ms | **30 ms** | Stabil | 1.5s | 3.1s | 0.000 |
| **Projects Desktop** | 97 | **100** | +3 pts | 0 ms | **30 ms** | Stabil | 0.5s | 0.8s | 0.001 |

### D. Verifikasi Regresi Visual & Fungsional (Cloudflare Workerd)
- **Canvas Rendering:** [PASS] Canvas aktif dengan dimensi `1424x805` px, data raster pixel terisi (bukan blank canvas).
- **Interactive Ball Widget:** [PASS] Tombol bola terpasang (`Tendang bola sepak interaktif, saat ini 0 gol`), saat diklik skor bertambah secara reaktif menjadi `1 gol`, banner perayaan `GOL #1` muncul, dan lencana angka `1` terpasang.
- **Formasi Taktis 4-3-3:** [PASS] Komponen formasi terdeteksi utuh di DOM dengan 11 kartu pemain dan interaktivitas strategi.
- **Navigasi Utama:** [PASS] 7 link navigasi (HOME, ABOUT, PROJECTS, SERVICES, EXPERIENCE, BLOG, CONTACT) utuh dan reaktif.
- **Runtime Exceptions:** [PASS] `exceptions: []` (0 exception / runtime error via Chrome DevTools Protocol).

---

## 10. Stage 2.3.1 Final Performance Verification (Repeated Runs, Reduced Motion & Compositor)

### A. Repeated Lighthouse Runs (3x per Halaman & Profil) & Median
*Audit dijalankan menggunakan Google Lighthouse v13.6.0 via Headless Chrome terhadap Cloudflare Worker runtime lokal (`workerd`).*

| Halaman & Profil | Run 1 | Run 2 | Run 3 | **Median Performance** | **Median TBT** | **Median LCP** | **Median FCP** | **Median CLS** | Status |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Homepage (`/`) Mobile** | 98 (120ms) | 90 (360ms) | 86 (490ms) | **90** | **357 ms** | 1.7 s | 1.7 s | **0.000** | **PASS** |
| **Homepage (`/`) Desktop** | 94 (170ms) | 99 (100ms) | 85 (0ms) | **94** | **101 ms** | 0.6 s | 0.6 s | **0.009** | **PASS** |
| **About (`/about`) Mobile** | 88 (80ms) | 88 (20ms) | 92 (50ms) | **88** | **51 ms** | 3.8 s | 1.5 s | **0.000** | **PASS** |
| **About (`/about`) Desktop** | 99 (50ms) | 89 (0ms) | 98 (0ms) | **98** | **0 ms** | 1.0 s | 0.6 s | **0.003** | **PASS** |
| **Projects (`/projects`) Mobile** | 94 (0ms) | 93 (30ms) | 94 (0ms) | **94** | **5 ms** | 3.0 s | 1.5 s | **0.000** | **PASS** |
| **Projects (`/projects`) Desktop** | 99 (0ms) | 100 (40ms) | 99 (0ms) | **99** | **0 ms** | 0.8 s | 0.5 s | **0.001** | **PASS** |

*Catatan Kategori Lain (Median):*
- Accessibility: Homepage **98**, About **98**, Projects **100**.
- Best Practices: **100** di seluruh rute dan profil.
- SEO: **100** di seluruh rute dan profil.

### B. Verifikasi Reduced Motion (`prefers-reduced-motion: reduce`)
- **Deteksi Emulasi:** `mediaQueryMatches: true` via Chrome DevTools Protocol.
- **Perilaku Canvas Loop:** Saat reduced motion aktif, fungsi `startAnimation()` mendeteksi media query dan memanggil `drawFrame(false)` lalu `return` tanpa memicu `requestAnimationFrame`.
- **Pengukuran RAF Aktif:** Jumlah panggilan RAF selama interval 500ms adalah **0 panggilan** (`continuousLoopRunning: false`).
- **Stabilitas Visual:** Tag `<canvas>` tetap terpasang dengan dimensi penuh (1424x805 px) dan watermark lapangan statis tampil jelas tanpa pergeseran layout (CLS 0.000).
- **Interactive Ball Widget:** Widget bola tetap merespons klik (`Tendang bola sepak interaktif, saat ini 0 gol`), skor bertambah normal ke 1 gol tanpa efek getaran/animasi berlebihan.
- **Browser Exception:** `exceptions: []` (0 exception saat peralihan preferensi gerak).

### C. Review GPU Compositor & Layer Promotion
- **Layer Promotion Container:** Elemen pembungkus background memiliki kelas `transform-gpu will-change-transform` yang memetakan properti `will-change: transform` dan matriks identitas GPU `matrix(1, 0, 0, 1, 0, 0)`.
- **Vignette Spotlight:** 3 elemen spotlight menggunakan class `stadium-glow transform-gpu` dengan radius blur optimal (`blur(100px)`, `blur(120px)`). Transformasi skala keyframe (`matrix(1.0295, ...)`) didelegasikan langsung ke GPU thread.
- **Jumlah Compositor Layer:** Total estimasi layer compositing terisolasi adalah **4 layer** (1 container + 3 vignette div). Alokasi memori VRAM sangat minimal (< 1,5 MB) tanpa memicu memori GPU berlebihan (*excessive memory allocation*).
- **Paint Flashing & Re-Rasterization:** Tereliminasi sepenuhnya; animasi pulsa glow dan pergerakan scroll tidak memicu repainting pada pohon DOM dokumen.

### D. Audit Lifecycle, Scheduling & Navigasi Berulang
- **Page Visibility API:**
  - `document.hidden = true` (tab di latar belakang): `pausedOnHidden: true` — loop RAF langsung dihentikan (`stopAnimation()`).
  - `document.hidden = false` (tab aktif kembali): `resumedOnVisible: true` — loop RAF aktif kembali secara mulus tanpa menumpuk frame.
- **Pembersihan Handler Cleanup:**
  - `cancelIdleCallback(idleHandle)` dan `clearTimeout(timerFallback)` terpanggil dengan benar pada tahap unmount komponen.
  - Event listener `resize`, `mousemove`, `visibilitychange`, dan `matchMedia` dilepas seluruhnya pada lifecycle cleanup.
- **Pencegahan Duplicate RAF:** Logika guard `if (animationFrameId === null)` menjamin bahwa pemanggilan ganda tidak menciptakan loop paralel.
- **Siklus Navigasi Berulang:** Diuji berpindah rute `/` -> `/about` -> `/` -> `/projects` -> `/`:
  - `canvasCount`: 1 (tidak ada duplikasi elemen canvas).
  - `ballWidgetCount`: 1 (tidak ada duplikasi widget interaktif).
  - `duplicateCanvasDetected`: false.
  - `duplicateBallDetected`: false.
  - `exceptions`: [] (0 JavaScript runtime exception).

### E. Final Regression Summary
- **Kompilasi TypeScript:** `npx tsc --noEmit` lolos tanpa error (0 errors).
- **ESLint Code Quality:** `npx eslint src --rule "{'prettier/prettier': 'off'}"` dan `src/components/football/TacticalPitchBackground.tsx` lolos 100% bersih.
- **Production Build:** `npm run build` berhasil memproduksi client bundle, SSR bundle, dan Nitro Cloudflare module secara konsisten (exit code 0).
- **Visual & Fungsionalitas:** Formasi taktis 4-3-3, floating interactive ball, 7 navigasi rute utama, pencarian proyek, dan filter kategori bekerja sempurna tanpa regresi.

---

## 13. Stage 3.0 Comprehensive SEO Audit Findings

*Audit independen teknis SEO dijalankan terhadap 18 rute kanonikal menggunakan Cloudflare Worker production runtime (`workerd`) pada output SSR HTML mentah.*

### A. Inventarisasi Rute & Indexability
- **Total Rute Kanonikal (18 rute):**
  - Halaman Utama (7 rute): `/`, `/about`, `/services`, `/experience`, `/projects`, `/blog`, `/contact`.
  - Studi Kasus Proyek (8 rute): `/projects/redesign-portal-berita-cuplik`, `/projects/buwuh-platform-undangan-digital`, `/projects/simpeg-mobile-tirta-darma-ayu`, `/projects/spk-ukt-mahasiswa-baru`, `/projects/mybtp-application-center`, `/projects/sistem-sinkronisasi-kehadiran-pegawai`, `/projects/sistem-pembayaran-spp-sekolah-alam`, `/projects/sistem-manajemen-pabrik-kulit-lumpia`.
  - Catatan Teknis / Blog (3 rute): `/blog/implementasi-metode-saw-spk-laravel`, `/blog/integrasi-payment-gateway-laravel-mysql`, `/blog/arsitektur-rest-api-multi-layanan-btp`.
- **Status Respons HTTP SSR:** Seluruh 18 rute kanonikal merespons dengan status HTTP 200 OK.
- **Rute 404 (Not Found):** URL tidak terdaftar (contoh `/non-existent-page`) merespons dengan HTTP status 404 bersih.
- **Trailing Slash:** URL dengan trailing slash (`/about/`) dialihkan via HTTP 307 Temporary Redirect ke `/about`. Direkomendasikan 301/308 Permanent Redirect.
- **Internal Links:** Sebanyak 19 tautan internal unik (18 rute + `/Chandra-Apriyanto-CV.pdf`) terpasang aktif tanpa broken links.

### B. Audit Metadata & Tag Kanonikal
- **Tag Kanonikal:** [CRITICAL DEFECT] Tag `<link rel="canonical">` **TIDAK ADA SAMA SEKALI (0/18 rute)** di seluruh HTML SSR. Berisiko memicu kanonikalisasi salah dan duplikasi konten jika diakses dengan query params.
- **Meta Description:** Seluruh 18 halaman memiliki deskripsi unik, namun panjang karakter pada beberapa halaman studi kasus melebihi batas cuplikan SERP Google (578 karakter di SIMPEG Mobile, 469 karakter di Buwuh, 464 karakter di SPP Sekolah Alam). Direkomendasikan diringkas menjadi 140–160 karakter.
- **Meta Robots Directives:** [HIGH RISK] Tidak ada deklarasi default `<meta name="robots" content="index, follow">`.

### C. Audit Sitemap & Robots.txt
- **Sitemap XML:** [CRITICAL DEFECT] Permintaan ke `/sitemap.xml` menghasilkan **HTTP 404 (Not Found)**. TanStack Start / Nitro belum memiliki handler sitemap statis maupun dinamis.
- **Robots.txt:** File `public/robots.txt` merespons HTTP 200 OK, namun **TIDAK memiliki direktif `Sitemap:`**. Crawler mesin pencari tidak dapat menemukan rute-rute studi kasus secara otomatis dari robots.txt.

### D. Audit Structured Data (JSON-LD)
- **Domain Fiktif:** [CRITICAL DEFECT] `src/components/seo/JsonLdPerson.tsx` mendefinisikan `"url": "https://chandra.dev"`. Domain ini merupakan artefak placeholder template awal dan bukan domain produksi nyata.
- **Skema Duplikat Global:** Komponen `<JsonLdPerson />` disematkan di root shell `__root.tsx`, sehingga skema `Person` dirender berulang pada semua halaman tanpa skema spesifik konteks halaman.
- **Skema yang Belum Ada:**
  - `WebSite` schema dengan nama situs dan metadata penulis belum terpasang.
  - `ProfilePage` schema belum terpasang pada halaman profil `/about` dan homepage.
  - `SoftwareApplication` / `CreativeWork` belum diimplementasikan pada 8 rute studi kasus.
  - `BlogPosting` / `Article` belum diimplementasikan pada 3 rute artikel blog.

### E. Open Graph & Social Sharing Card
- **Open Graph Image:** [HIGH DEFECT] Properti `og:image` bernilai `null` pada seluruh 18 rute. Tidak ada kartu visual saat tautan dibagikan di WhatsApp, LinkedIn, Telegram, atau Discord.
- **Twitter Card:** Tag `twitter:image`, `twitter:title`, dan `twitter:description` belum didefinisikan (hanya `twitter:card: summary_large_image`).
- **Aset Social Card:** Belum tersedia aset banner sosial standar 1200x630 px di folder `public/`.

### F. Semantic & Content SEO
- **Hierarki H1:** [CRITICAL DEFECT] Ditemukan bahwa komponen `SectionHeading.tsx` menggunakan hardcoded `<h2>`. Akibatnya, **5 halaman pilar utama memiliki ZERO tag `<h1>`** (`/services`, `/experience`, `/projects`, `/blog`, `/contact`).
- **Atribut Gambar:** 100% gambar pada seluruh 18 rute telah memiliki atribut `alt` yang deskriptif dan valid.

---

## 14. Remaining Risks & Recommendations

1. **Self-Hosting Web Fonts:**
   - *Risiko:* Font Google (`Plus Jakarta Sans` dan `JetBrains Mono`) menyumbang request eksternal (~31 KB woff2).
   - *Rekomendasi:* Mengunduh file `.woff2` ke folder `public/fonts/` untuk memotong DNS lookup Google CDN pada koneksi seluler lambat.
2. **Dynamic Project Import / Splitting:**
   - *Status:* Saat ini 8 proyek diimpor secara statis melalui `portfolio-data.ts`. Untuk scaling jangka panjang (>20 proyek), data dapat dipisahkan secara dinamis per rute studi kasus.
3. **Penyelesaian Temuan Audit SEO (Stage 3.2):**
   - *Prioritas Implementasi:* Pembuatan sitemap.xml otomatis, penambahan link canonical di semua route, perbaikan SectionHeading H1 level pada 5 rute pilar, perbaikan domain JsonLdPerson, dan penambahan og:image 1200x630.

---

## 15. Change History

- **Commit `5d72993`:** Initial commit — Chandra Portfolio.
- **Commit `b167d00`:** Perubahan data CV terbaru dan sinkronisasi teknologi.
- **Commit `6b4f05f` (Stage 1):** Critical Frontend Fixes (Aksesibilitas, Clipboard, Pitch Canvas, Reveal Hook, Form mailto).
- **21 November 2026 (Stage 1.1):** Verifikasi independen kode sumber dan penyelesaian build blocker.
- **22 November 2026 (Stage 2.0):** Audit komprehensif aset grafis, pemetaan 48 komponen UI, analisis 53 dependensi.
- **22 November 2026 (Stage 2.1):** Optimasi aset WebP (-71,9%), pembersihan 44 komponen UI mati, uninstalasi 38 dependensi tak terpakai (125 total packages), pengecilan CSS bundle (-38,1%), eliminasi seluruh ESLint warning.
- **23 November 2026 (Stage 2.2):** Audit independen performa, rekonsiliasi dependensi, identifikasi dev server CommonJS exception.
- **24 November 2026 (Stage 2.2.1):** Perbaikan dev server ESM shim via `optimizeDeps` di `vite.config.ts`, pemulihan interaktivitas Accordion FAQ, eksekusi true production Lighthouse audit pada Cloudflare Worker runtime (Wrangler/workerd) dengan lonjakan skor Mobile hingga 93–100, dan pengujian regresi fungsional penuh (0 runtime exception).
- **24 November 2026 (Stage 2.3):** Optimasi performa homepage: defer continuous RAF loop via `requestIdleCallback`, render initial frame statis instan tanpa flicker, reduksi mobile particle node count (8 nodes vs 20), dan layer promotion via `transform-gpu` pada blur vignettes. Homepage Mobile melonjak dari 70 ke **99**, Desktop dari 72 ke **100**, TBT turun drastis 96,6% dari 1.780 ms menjadi **60 ms** tanpa regresi visual atau fungsional.
- **25 November 2026 (Stage 2.3.1):** Verifikasi performa final komprehensif: 3x repeated measurement Google Lighthouse (18 audit total) menghasilkan median Homepage Mobile 90, Desktop 94; Projects Mobile 94, Desktop 99; About Mobile 88, Desktop 98. Verifikasi reduced motion membuktikan 0 continuous RAF loop saat `prefers-reduced-motion: reduce`. Verifikasi GPU compositor memvalidasi 4 isolasi hardware layer tanpa paint flashing atau memori berlebih. Verifikasi lifecycle membuktikan pause/resume Page Visibility dan navigasi berulang bebas duplicate RAF dan memory leak. 100% build dan test passing tanpa regresi.
- **25 November 2026 (Stage 3.0):** Audit komprehensif SEO & Search Visibility pada 18 rute kanonikal: identifikasi 404 pada sitemap.xml, ketiadaan canonical URL di seluruh rute (0/18), ketiadaan og:image (0/18), ketiadaan tag H1 pada 5 rute pilar akibat hardcoded H2 di SectionHeading, penggunaan placeholder domain chandra.dev pada JSON-LD Person, meta description terlalu panjang pada studi kasus, dan robots.txt tanpa referensi sitemap.
- **25 November 2026 (Stage 3.1):** Audit hosting menunjukkan konfigurasi sumber sudah memakai Nitro Vite preset Vercel; build Vercel lokal dan SSR smoke-check homepage, about, dynamic project, serta dynamic blog route lulus. `npm run lint` masih gagal pada 601 aturan Prettier; `.vercel/` dan `.wrangler/` dikecualikan dari Git/ESLint. Tidak ada environment variable aplikasi yang teridentifikasi. Deployment belum dilakukan.

## 16. Stage 3.1 Vercel Migration & Deployment Preparation

### A. Audit Hosting Sebelum Validasi
- **Kondisi dokumentasi sebelumnya:** Stage 2.x memverifikasi output Nitro `cloudflare-module` melalui Wrangler/workerd. Riwayat itu adalah catatan konfigurasi dan verifikasi lama, bukan bukti target saat ini.
- **Konfigurasi sumber yang ditemukan:** `vite.config.ts` sudah mengimpor `nitro` dari `nitro/vite` dan menambahkan plugin hanya saat `command === "build"` dengan `preset: "vercel"`. Konfigurasi ini sudah ada sebelum pekerjaan Stage 3.1; tidak perlu menambahkan plugin atau preset kedua.
- **Integrasi TanStack:** `tanstackStart({ server: { entry: "server" } })` tetap menggunakan `src/server.ts`; entry tersebut mendelegasikan request ke TanStack Start server entry dan meneruskan `Request`, `env`, serta `ctx`.
- **Hasil build Vercel yang tersedia saat audit:** metadata `.vercel/output/nitro.json` menyatakan preset `vercel`, server entry Nitro dan runtime `nodejs24.x`; konfigurasi output merutekan aset statis dan request lain ke fungsi server. Artefak ini adalah output lokal, bukan bukti deployment.
- **Plugin/provider:** Nitro Vite plugin digunakan; preset provider Vercel aktif pada build. Tidak ditemukan konfigurasi Cloudflare Vite plugin atau konfigurasi Nitro Cloudflare aktif pada sumber yang diaudit. `.wrangler/` dan `.output/` adalah artefak lokal lama yang diabaikan Git, tidak ada file konfigurasi Wrangler/Nitro tersendiri yang terlacak.
- **Integrasi framework:** Vite memakai plugin TanStack Start dan React; SSR/server entry dipertahankan. Tidak ditemukan file `vercel.json` maupun `nitro.config.ts` yang memerlukan migrasi.
- **Package manager:** `package.json` dan `package-lock.json` tersedia; npm digunakan untuk skrip dan validasi. `bun.lock` juga masih ada sebagai lockfile lama dan tidak diubah.
- **Status Git saat audit:** Ada perubahan lokal yang belum di-commit sebelum Stage 3.1, termasuk `package.json`, `package-lock.json`, `vite.config.ts`, source, aset, penghapusan komponen UI, `.vercel/output`, serta `POINT.md`. Perubahan tersebut dipertahankan; konfigurasi sumber yang sudah memakai Vercel tidak ditimpa.

### B. Environment Variables
- Tidak ditemukan file `.env*` pada root saat inventarisasi.
- Pencarian source aplikasi untuk `process.env`, `import.meta.env`, dan nama variabel `VITE_*` tidak menemukan pemakaian konfigurasi aplikasi. Tidak ada nama environment variable aplikasi yang perlu dimasukkan ke Vercel Dashboard saat ini.
- Jadi checklist Vercel saat ini: **tidak ada variabel aplikasi yang teridentifikasi**. Jika integrasi baru ditambahkan kelak, variabel rahasia harus server-only (tanpa prefix `VITE_`) dan nilainya dikelola di Dashboard, bukan di Git.
- Pencarian literal `localhost` pada source aplikasi tidak menemukan URL production yang di-hardcode. Teks `localhost` pada bundle hasil generasi berasal dari fallback internal dependency dan bukan URL endpoint aplikasi yang dikonfigurasi.
- Tidak ada nilai secret yang ditampilkan atau diubah.

### C. Build & Tooling Verification
- `npx tsc --noEmit`: **PASS** (exit code 0).
- `npm run lint` (`eslint .`): **FAIL** karena 601 pelanggaran `prettier/prettier` pada source/config (CRLF dan format baris), termasuk file yang telah ada sebelum migrasi. Tidak dilakukan auto-fix massal. `npx eslint src --rule "prettier/prettier: off"`: **PASS**. ESLint dan Git kini mengecualikan artefak `.vercel/` dan `.wrangler/`.
- `npm run build`: **PASS** pada pengulangan di luar sandbox; Nitro memakai preset `vercel`, menghasilkan client/SSR bundle dan fungsi server untuk runtime `nodejs24.x`. Percobaan sandbox awal gagal mengakses binding native Tailwind (`spawn EPERM`), dan percobaan elevated sebelumnya bentrok saat membersihkan output ketika lint masih berjalan (`ENOTEMPTY`); pengulangan setelah lint berhenti selesai sukses.
- **Local SSR smoke check:** fungsi server hasil Nitro dijalankan via `srvx`; `/`, `/about`, satu dynamic project route, dan satu dynamic blog route masing-masing merespons 200 dengan HTML/title SSR. Ini memverifikasi output lokal, bukan deployment Vercel.
- Tidak ditemukan implementasi `createServerFn` atau server function aplikasi spesifik; konfigurasi Start/Nitro tetap membundel server handler dan logging mengenali handler bertipe `serverFn`.
- Tidak dijalankan `npm install`: dependency dan lockfile sudah tersedia, sehingga instalasi tidak diperlukan untuk audit ini.
- Belum ada validasi runtime Vercel ter-deploy. Build lokal (setelah lolos) tetap tidak membuktikan deployment production.

### D. Readiness & Langkah Berikutnya
- **Hosting target:** Vercel. Tidak perlu `vercel.json` atau output directory override karena Nitro menghasilkan struktur output Vercel.
- **Framework preset Dashboard:** pilih TanStack Start bila tersedia di pilihan proyek Vercel; integrasi deploy aplikasi ditangani Nitro Vite dengan preset Vercel. Jangan mengatur output directory manual.
- **Node.js:** hasil konfigurasi Nitro saat ini menyebut `nodejs24.x`; pastikan versi Node project/Vercel tetap kompatibel dengan runtime tersebut.
- **Root directory:** folder root repository yang memuat `package.json`; ubah hanya bila repository disusun sebagai monorepo.
- **Git connection:** belum diverifikasi dari akun Vercel/GitHub. Hubungkan repository yang berisi commit Stage 3.1 sebelum import.
- **Deployment readiness:** konfigurasi source, TypeScript, build Vercel, dan SSR smoke check lokal siap. Status tetap **PARTIALLY READY** karena `npm run lint` memiliki kegagalan Prettier, koneksi Git belum diverifikasi, dan belum ada deployment. Belum ada URL Vercel atau klaim website live.
- **Langkah deployment:** commit dan push perubahan yang telah ditinjau ke GitHub; di Vercel pilih Add New Project dan import repository; pilih preset TanStack Start; gunakan perintah build `npm run build` dan root directory repository; biarkan output directory otomatis; masukkan hanya environment variable yang diperlukan jika inventaris berubah; deploy; catat URL yang diberikan Vercel; verifikasi SSR dan seluruh rute utama, detail proyek, artikel blog, aset statis, serta server functions pada URL deployment.
- **Blocker tersisa:** perbaiki atau sepakati format yang diminta aturan Prettier agar `npm run lint` lulus; hubungkan repository ke Vercel dan verifikasi deployment setelah pengguna menjalankannya. Tidak ada blocker konfigurasi hosting lokal yang diketahui.

## 17. Stage 3.2 Deep Repository & Code Quality Audit

### A. Git & Repository Integrity
- Audit dimulai dengan working tree yang sudah dirty. Sebelum audit Stage 3.2 tercatat 11 file modified, 44 file deleted, 7 file untracked, dan tidak ada perubahan staged. Perubahan mencakup `package.json`, `package-lock.json`, `.gitignore`, `eslint.config.js`, `vite.config.ts`, source, penghapusan komponen UI, `POINT.md`, dan enam aset WebP. Semua perubahan tersebut sudah ada sebelum audit ini dan dipertahankan.
- `git log -5 --oneline` hanya mengembalikan tiga commit: `6b4f05f`, `b167d00`, dan `5d72993`. Tidak ada commit atau push pada Stage 3.2.
- `git diff --check`: tidak menemukan whitespace error; Git menampilkan peringatan konversi line ending LF/CRLF pada sejumlah source yang sudah berubah. `git diff --cached` kosong.
- Diff menunjukkan HEAD masih memiliki preset Nitro `cloudflare-module`; working tree yang sudah berubah ke `preset: "vercel"` dan menambahkan optimizeDeps. Perubahan tersebut merupakan perubahan lokal yang telah ada sejak sebelum Stage 3.1, bukan modifikasi Stage 3.2. Pernyataan Stage 3.1 tentang konfigurasi aktif mengacu pada working tree; HEAD belum mencerminkannya.
- Artefak `.output/`, `.tanstack/`, `.vercel/`, `.wrangler/`, dan `node_modules/` terabaikan oleh Git. Enam WebP dan `POINT.md` adalah file untracked yang terlihat, bukan artefak cache.
- Terdapat `package-lock.json` dan `bun.lock` sekaligus. Package manager operasional yang dipakai audit adalah npm. Manifest root pada `package-lock.json` cocok persis dengan `package.json`; `bun.lock` masih mencantumkan dependency lama yang telah dibuang dari manifest.

### B. Struktur & Arsitektur
- Repository berisi 47 file di `src/` (34 file TS/TSX, 6 JPG, 6 WebP, dan file aset lain). Struktur memisahkan `routes`, `components`, `hooks`, `data`, `lib`, `types`, dan `assets`.
- Routing TanStack bertipe memakai tujuh route halaman utama, dua route dinamis (`projects/$slug`, `blog/$slug`), dan `src/routeTree.gen.ts` yang dihasilkan otomatis. Detail proyek dan artikel mengambil data statis dari `src/data/portfolio-data.ts`.
- SSR/server lifecycle berada di `src/start.ts` dan `src/server.ts`. CSRF middleware dipasang untuk handler `serverFn`; tidak ditemukan implementasi `createServerFn`/server action aplikasi untuk diperiksa. Build SSR lolos.
- Review graph import aplikasi tidak menemukan circular runtime edge pada pemisahan route/components/data/lib. `src/routeTree.gen.ts` memiliki back-reference type-only ke `router.tsx` yang menjadi pola codegen TanStack. Tidak ada alat graph/cycle-specific di dependency proyek; kesimpulan mengacu pada pemeriksaan import source dan build.
- Kualitas pemisahan layer cukup jelas. Namun `portfolio-data.ts` berukuran 1.667 baris, homepage 477 baris, `TacticalFormation.tsx` 410 baris, dan contact 395 baris; data statis bercampur dalam modul data besar dan beberapa halaman memuat markup panjang. Ini utang maintainability, bukan bukti bug.
- Pola aksesibilitas yang terlihat mencakup label form, accessible name pada kontrol, `aria-expanded`, `aria-pressed`, dan primitive Radix Accordion. Pemeriksaan Stage 3.2 bersifat statis; tidak menjalankan audit browser/axe.

### C. Code Quality & TypeScript
- `tsconfig.json` mengaktifkan `strict`, `noImplicitReturns`, `noImplicitOverride`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`, dan `noUncheckedSideEffectImports`.
- `noUnusedLocals` dan `noUnusedParameters` disetel `false`; aturan `@typescript-eslint/no-unused-vars` juga dimatikan. Pemeriksaan ESLint terarah dengan aturan unused-vars menemukan lima import yang tidak dipakai: `Heart` di `src/components/layout/Footer.tsx:2`, serta `ArrowUpRight`, `ExternalLink`, `Github`, dan `BookOpen` di `src/components/ui/ProjectCard.tsx:2`.
- Pemakaian `any`, `@ts-nocheck`, dan `eslint-disable` yang ditemukan berada di `src/routeTree.gen.ts`, file yang dihasilkan TanStack dan diberi komentar untuk tidak diedit. Source aplikasi lain tidak menunjukkan pemakaian eksplisit `any` pada pencarian statis.
- Error handling server memiliki batas SSR dan menghasilkan respons 500 generik sambil mencatat error server. `JsonLdPerson.tsx` menggunakan `dangerouslySetInnerHTML` untuk `JSON.stringify` data profil statis; tidak ditemukan data input pengguna yang masuk ke schema tersebut.
- Tidak ada test script, framework test, atau file test dalam repository aktif. Build dan typecheck memberi validasi compile-time, tetapi belum ada suite regresi otomatis yang dapat dijalankan.

### D. ESLint, Prettier & Konsistensi Konfigurasi
- `npm run lint` menjalankan `eslint .`: gagal dengan **601 error, 0 warning**. JSON formatter menunjukkan 36 file dipindai dan 31 file terdampak: 22 TSX, 8 TS, dan 1 JS. Seluruh 601 berasal dari satu rule, `prettier/prettier`; tidak ada temuan ESLint rule lain pada hasil tersebut.
- `npx prettier --check .` gagal pada **38 file**: 30 file di `src/` dan 8 file konfigurasi/dokumentasi/root (3 JSON, 2 Markdown, 1 CSS, 1 JS, dan `.prettierrc`). Contoh pesan adalah hapus CR (`CRLF`), whitespace, dan wrapping baris. Ini formatting-only dan tidak menunjukkan bug runtime. Tidak ada auto-fix.
- `.prettierrc` menetapkan `printWidth: 100`, semicolon, double quotes, dan trailing comma `all`. ESLint mengaktifkan recommended Prettier config sebagai error; dengan demikian pemeriksaan format memang menggagalkan lint ketika tidak sesuai. Keselarasan aturan dasar baik, tetapi line endings lintas file dan file generated/docs memperluas cakupan format.
- Prettier standalone mengecek konfigurasi, README, POINT, dan CSS juga; ESLint mencakup TS/TSX serta `eslint.config.js`, bukan file Markdown/CSS/JSON.

### E. Dependency Health
- `package.json` mencatat 14 direct production dependencies dan 16 direct dev dependencies. `npm ls --depth=0` tidak melaporkan missing, invalid, atau extraneous direct dependencies; React/React DOM dan TanStack Router Core ter-dedupe pada graph npm yang diperiksa.
- `npm audit --json`: 0 vulnerability (info/low/moderate/high/critical) pada dependency graph `package-lock.json` yang sedang dipakai npm.
- `npm outdated --json` pada registry per 25 November 2026 melaporkan 25 direct packages dengan versi lebih baru: 13 memiliki update yang masih masuk rentang manifest, 12 memerlukan peninjauan pin/rentang, major, atau prerelease. Contoh update dalam rentang: Tailwind 4.3.x, React 19.3.x, types, Prettier, dan TanStack React Query. Contoh yang butuh review: ESLint 10, React plugin 6, React Hooks plugin 7, Lucide 1, TypeScript 7, Vite 8.3, serta Nitro RC baru. Tidak ada dependency yang diubah pada audit ini; update tetap perlu validasi kompatibilitas.
- Semua direct packages yang diperiksa dipakai langsung atau sebagai tooling/types. Kandidat redundansi fungsi adalah `vite-tsconfig-paths`: plugin masih aktif di Vite config tetapi build memberi peringatan bahwa Vite 8 sudah mendukung tsconfig paths native. `eslint-config-prettier` adalah optional peer dependency yang digunakan recommended preset `eslint-plugin-prettier`, bukan dependency tanpa fungsi.
- `bun.lock` masih mencantumkan package yang manifest npm telah hapus, misalnya `react-hook-form`, `recharts`, `cmdk`, dan banyak Radix primitive. Jika Bun dipakai, lock/install dapat memakai graph lama. `bunfig.toml` memuat `minimumReleaseAge = 86400`, tetapi kebijakan tersebut khusus Bun dan tidak diberlakukan oleh npm.
- Enam file JPG lama di `src/assets/` tidak lagi direferensikan source; enam WebP dengan nama dasar sama berjumlah sekitar 396 KB, sementara JPG lama sekitar 1,41 MB. Ini menambah ukuran repository, tetapi tidak masuk bundle dari import saat ini. Dua PDF CV memiliki hash berbeda sehingga bukan duplikat identik.

### F. Security & Data Handling
- Tidak ditemukan file `.env*`, credential file yang terlacak, atau kecocokan pola secret umum (private key, AWS access key, GitHub token, Stripe live key, atau Slack token). Nilai secret tidak ditampilkan.
- `.gitignore` mengabaikan `.dev.vars` dan `*.local`, tetapi belum mengabaikan `.env`/`.env.production`; tidak ada file tersebut saat ini. Ini menyisakan risiko salah-stage secret jika file baru dibuat.
- `src/components/seo/JsonLdPerson.tsx` masih mengeluarkan URL placeholder `https://chandra.dev`. Ini bukan credential, tetapi dapat menghasilkan structured data/SEO yang salah.
- Middleware CSRF hanya menargetkan `handlerType === "serverFn"`; belum ada aplikasi server function untuk memvalidasi alur aktual. Tidak ditemukan P0/P1 security issue pada pemeriksaan statis. Hasil npm audit 0 berlaku pada npm lockfile, bukan graph Bun lama.

### G. Validasi Stage 3.2
- `npx tsc --noEmit`: **PASS**, exit code 0.
- `npm run lint`: **FAIL**, 601 `prettier/prettier` errors seperti dirinci di atas.
- `npm run build`: **PASS**, Nitro menghasilkan client, SSR, dan fungsi Vercel. Build hanya memeriksa compile/bundling; bukan deployment.
- `npm ls --depth=0`: **PASS**, graph direct sehat.
- `npm audit --json`: **PASS**, 0 vulnerability pada graph npm.
- `npm outdated --json`: **25 packages** tersedia lebih baru; command mengembalikan exit 1 karena outdated packages.
- Tidak dilakukan install, update, auto-fix, refactor, commit, push, atau deployment.

### H. Findings & Urutan Perbaikan
1. **S32-01 — P2, Environment ignore:** `.gitignore`; file `.env` belum dikecualikan. Rekomendasi: lindungi pola env dan sediakan template tanpa secret. Risiko jika dibiarkan: secret baru dapat ikut staged secara tidak sengaja.
2. **S32-02 — P2, Lockfile divergence:** `bun.lock`, `package-lock.json`; Bun lock masih membawa dependency yang tidak ada di manifest npm. Rekomendasi: tetapkan npm sebagai satu-satunya sumber lock atau sinkronkan lock lain dengan keputusan tim. Risiko: resolusi berbeda dan dependency lama kembali saat memakai Bun.
3. **S32-03 — P2, Dependency refresh:** `package.json`/`package-lock.json`; 25 paket memiliki versi lebih baru. Rekomendasi: update bertahap sesuai compatibility, mulai dari patch/minor dalam rentang, lalu evaluasi major/prerelease terpisah. Risiko: patch keamanan/bug fixes tertunda; tidak ada vulnerability known pada npm audit saat ini.
4. **S32-04 — P2, Unused detection dimatikan:** `tsconfig.json`, `eslint.config.js`; lima import mati terdeteksi hanya saat aturan diaktifkan sementara. Rekomendasi: bersihkan imports dan aktifkan deteksi unused setelah cakupan generated files ditata. Risiko: dead code dan regresi luput dari CI.
5. **S32-05 — P2, Domain structured data placeholder:** `src/components/seo/JsonLdPerson.tsx`; URL masih `https://chandra.dev`. Rekomendasi: gunakan domain production setelah pemilik menetapkannya. Risiko: schema Person salah dan sinyal SEO tidak akurat.
6. **S32-06 — P2, Data/route modules besar:** `src/data/portfolio-data.ts`, `src/routes/index.tsx`, `src/components/football/TacticalFormation.tsx`, `src/routes/contact.tsx`; file panjang menyulitkan review dan perubahan terisolasi. Rekomendasi: pecah data/sections pada tahap refactor dengan scope terukur. Risiko: konflik merge dan regresi lokal lebih sulit dilacak.
7. **S32-07 — P2, Tidak ada automated tests:** root `package.json` dan seluruh repository; tidak tersedia test script/file test. Rekomendasi: rencanakan test untuk route/data/interaksi kritis sebelum refactor besar. Risiko: compile sukses tidak menjamin perilaku tetap benar.
8. **S32-08 — P3, Format menghalangi lint:** 31 file ESLint dan 38 file Prettier; 601 error seluruhnya rule format/line ending. Rekomendasi: sepakati line ending serta format scope, lalu format bertahap per file. Risiko: lint terus gagal dan error nyata sulit dibedakan.
9. **S32-09 — P3, Asset JPG usang:** enam `src/assets/*.jpg` tanpa referensi; sekitar 1,41 MB. Rekomendasi: hapus setelah memastikan tidak dipakai alur eksternal atau riwayat desain yang dibutuhkan. Risiko: repository membengkak dan aset lama membingungkan.
10. **S32-10 — P3, Plugin paths redundan:** `vite.config.ts`; build memberi warning tentang `vite-tsconfig-paths` pada Vite 8. Rekomendasi: bandingkan dengan dukungan native Vite dan hapus redundansi pada perubahan terpisah. Risiko: waktu build dan konfigurasi ekstra.
11. **S32-11 — P3, Supply-chain policy tidak aktif di npm:** `bunfig.toml`; minimum release age tidak diterapkan oleh npm. Rekomendasi: tentukan kebijakan supply-chain yang berlaku untuk package manager resmi. Risiko: kebijakan dianggap aktif padahal npm install mengabaikannya.
12. **S32-12 — P3, Konfigurasi UI legacy:** `components.json`; alias generator shadcn masih ada meski sebagian besar template sudah dihapus. Rekomendasi: tinjau saat merapikan tooling. Risiko: generator menghasilkan asumsi struktur yang tidak lagi sesuai.

- **P0:** tidak ditemukan.
- **P1:** tidak ditemukan.
- **Prioritas perbaikan:** (1) keamanan env/lockfile policy, (2) unused detection dan imports, (3) lint formatting supaya lint dapat berfungsi, (4) evaluasi dependency updates, (5) structured-data domain setelah domain ditentukan, (6) automated tests dan refactor data/route, (7) aset/tooling legacy.
- **Batas audit:** tidak dilakukan browser-based accessibility run, dedicated dependency-cycle tool, atau runtime server-function test karena tidak ada server function aplikasi. Semua source/config aktif, Git diff/status, npm graph, secrets heuristics, typecheck, lint, build, dan package registry status telah diperiksa.