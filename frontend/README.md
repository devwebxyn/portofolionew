# Laboratorium pribadi Samuel Indra Bastian

Frontend publik berdiri sendiri. Jalankan `pnpm install --frozen-lockfile` dan
`pnpm dev` dari folder ini. Salin `.env.example` ke `.env.local` bila perlu
mengatur `NEXT_PUBLIC_SITE_URL` untuk metadata.

Halaman proyek berisi catatan riset lokal dan tautan repositori. Kontak
menggunakan tautan email dan kanal komunikasi langsung. Tidak ada koneksi ke
Go API, Appwrite, atau admin; perubahan melalui admin tidak mengubah frontend.

Gunakan `pnpm lint`, `pnpm build`, dan `pnpm exec tsc --noEmit` untuk memeriksa
frontend. Untuk smoke test frontend dan stack admin/backend yang terpisah,
bangun kedua aplikasi Next.js dan jalankan `bash tests/run-smoke.sh` dari root
repositori. Lihat [panduan deploy](../DEPLOY.md).
