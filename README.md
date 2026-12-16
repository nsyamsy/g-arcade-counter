# Arcade Counter 2026

Kalkulator poin lokal untuk memantau progres **Google Cloud Arcade** dan **Google Cloud Arcade Facilitator (GCAF) 2026** dari profil publik Google Cloud Skills Boost / Google Skills.

Aplikasi ini berjalan 100% secara lokal menggunakan **Node.js** bawaan tanpa dependensi eksternal (`node_modules` tidak diperlukan) dan dilengkapi antarmuka dwibahasa (**Indonesia / English**) serta mode tema **Terang / Gelap**.

## Fitur Utama

- **Pembacaan Profil Publik Otomatis:** Mendukung URL penuh (`https://www.cloudskillsboost.google/public_profiles/<UUID>` atau `skills.google/public_profiles/<UUID>`) maupun UUID langsung.
- **Proxy Lokal Bebas CORS:** Server Node.js mengambil dan mem-parsing HTML profil publik di sisi backend lokal sehingga tidak terblokir kebijakan CORS browser.
- **Perhitungan Poin Season 2026 (Jan–Des 2026):**
  - **Arcade Game:** 1 Game = `1 poin` (game spesial Jan–Jun 2026 bernilai `2–3 poin`).
  - **Skill Badge Resmi:** Setiap 2 Skill Badge = `1 poin` (`Math.floor(skills / 2)`).
  - **Course Completion Biasa:** `0 poin`.
- **Milestone Fasilitator (13 Jul – 29 Sep 2026):**
  - **Milestone 1:** 6 Games + 14 Skill Badges -> Bonus `+7 poin`
  - **Milestone 2:** 8 Games + 28 Skill Badges -> Bonus `+18 poin`
  - **Milestone 3:** 10 Games + 42 Skill Badges -> Bonus `+29 poin`
  - **Ultimate Milestone:** 12 Games + 56 Skill Badges -> Bonus `+40 poin`
  - Bonus tidak bersifat akumulatif (hanya bonus milestone tertinggi yang dihitung).
  - Dilengkapi indikator kekurangan badge, info badge tambahan di luar periode Fasilitator, serta toggle **Simulasi Season 2026 (Jan–Des)**.
- **Bonus Klaim Manual (tersimpan di `localStorage` per profil):**
  - **Bonus Milestone AI Agent:** `+10 poin`.
  - **Arcade Build-a-thon: Deploy Your AI Agent:** `+6 poin` (build, deploy ke Cloud Run, & verifikasi) + `+1 poin` bonus demo media sosial.
  - Deteksi otomatis badge Build-a-thon di profil dan notifikasi **Build-a-thon Giveaway** (kenaikan 1 tier otomatis untuk ambang `18–49` -> Trooper dan `55–74` -> Ranger).
- **Tier Hadiah (Sistem Waterfall):**
  - **Arcade Trooper:** `50–74 poin` (kuota 6.000)
  - **Arcade Ranger:** `75–94 poin` (kuota 4.000)
  - **Arcade Champion:** `95–119 poin` (kuota 3.000)
  - **Arcade Legend:** `120+ poin` (kuota 2.500)
- **Dwibahasa & Tema:** Pengalih bahasa `ID` / `EN` dan tema `Terang` / `Gelap` tersimpan otomatis di browser.

## Prasyarat

- **Node.js** versi 18 ke atas (mendukung `fetch` native; diuji pada Node.js `v22.14.0`).

## Cara Menjalankan Secara Lokal

1. Clone atau masuk ke direktori project:
   ```bash
   git clone https://github.com/nsyamsy/g-arcade-counter.git
   cd g-arcade-counter
   ```
2. Jalankan server lokal:
   ```bash
   npm start
   ```
   atau:
   ```bash
   node server.mjs
   ```
3. Buka browser dan akses:
   ```text
   http://localhost:3456
   ```
   *(Opsional)* Untuk mengganti port default `3456`, atur environment variable `PORT`:
   ```bash
   PORT=4000 node server.mjs
   ```

## Cara Penggunaan

1. Pastikan profil Google Cloud Skills Boost kamu sudah diatur ke **Public** (`Edit profile` -> centang `Make profile public`).
2. Salin tautan profil publik (`https://www.cloudskillsboost.google/public_profiles/<UUID>`) atau UUID-nya saja.
3. Tempel ke kolom input di `http://localhost:3456`, lalu klik **Hitung Poin** / **Calculate Points**.
4. Centang klaim manual (**Bonus Milestone AI Agent** / **Build-a-thon**) sesuai progres verifikasi yang sudah kamu selesaikan.

## Struktur Project

```text
g-arcade-counter/
├── lib/
│   ├── gameCatalog.js   # Katalog Arcade Game bulan berjalan
│   ├── gameRules.js     # Aturan deteksi & kategorisasi Arcade Game
│   ├── parseProfile.js  # Parser HTML profil publik & filter periode
│   ├── pastGames.js     # Arsip game Jan-Nov 2026 beserta bobot 1-3 poin
│   ├── points.js        # Konstanta Milestone, Tier, Bonus, & kalkulasi skor
│   ├── scoring.js       # Klasifikasi badge (Game / Skill Badge / Non-poin)
│   └── skillCatalog.js  # Daftar Skill Badge resmi Google Cloud
├── public/
│   ├── favicon.svg      # Logo & favicon aplikasi (SVG)
│   ├── index.html       # Struktur halaman utama
│   ├── styles.css       # Styling tema Terang/Gelap & tata letak responsif
│   └── app.js           # Logika UI, i18n (ID/EN), toast, & state localStorage
├── package.json
├── server.mjs           # HTTP server lokal & endpoint API
└── README.md
```

## Endpoint API Lokal

- `GET /api/health` — Mengecek status server serta konfigurasi `milestones` dan `tiers`.
- `POST /api/count` — Menerima body JSON `{ "profileUrl": "<URL atau UUID>" }` dan mengembalikan rincian poin, milestone, dan status Build-a-thon.

## Referensi Aturan

- Halaman resmi program: [go.skills.google/arcade](https://go.skills.google/arcade)
- Referensi aturan & katalog komunitas: [arcadehub.web.id](https://arcadehub.web.id/) ([ravi-arnan/arcadehub-id](https://github.com/ravi-arnan/arcadehub-id))
