# CinemaBox – Movie Discovery Platform

CinemaBox adalah aplikasi web berbasis Next.js untuk menjelajahi film dan mengelola koleksi film favorit.

## Fitur Utama

- Menampilkan daftar film.
- Menjelajahi katalog film.
- Menambahkan film ke koleksi.
- Mengedit data film.
- Menghapus film.
- Melihat detail film berdasarkan ID.
- REST API menggunakan Route Handlers.
- Validasi data dan penanganan film yang tidak ditemukan.

## Teknologi

- Next.js
- React
- TypeScript
- Tailwind CSS
- JavaScript
- REST API

## Struktur Project

```text
app/
├── api/
│   └── films/
│       ├── route.ts
│       └── [id]/
│           └── route.ts
├── film/
│   ├── error.tsx
│   ├── loading.tsx
│   └── page.tsx
├── koleksi/
│   └── page.tsx
├── components/
│   └── KatalogFilm.tsx
├── lib/
│   └── filmStore.ts
├── globals.css
├── layout.tsx
└── page.tsx
```

## Cara Menjalankan Project

1. Buka folder project di VS Code.
2. Jalankan terminal.
3. Instal dependencies:

```bash
npm install
```

4. Jalankan development server:

```bash
npm run dev
```

5. Buka browser dan akses:

```text
http://localhost:3000
```

## Pengujian API

Pengujian API dilakukan menggunakan Postman, meliputi:

- GET – Menampilkan semua film.
- GET – Menampilkan detail film.
- POST – Menambahkan film.
- PATCH – Mengubah data film.
- DELETE – Menghapus film.
- Validasi ID film yang tidak ditemukan.

## Status

Project CinemaBox telah dibuat dan diuji menggunakan browser serta Postman.