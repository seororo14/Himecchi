# PSAS Kelas 5 — Cakupan Kurikulum Pengganti

Semua materi, latihan, simulasi PSAS, dan konten game lama diganti dengan cakupan berikut. Data akun dan ekonomi Firebase (XP, koin, inventaris avatar, pencapaian, dan leaderboard) tidak dihapus.

| Subject ID | Mata pelajaran | Bab |
|---|---|---|
| indonesia | Bahasa Indonesia | 4 Belajar Berwirausaha; 5 Cinta Indonesia; 6 Sayangi Bumi |
| ipas | IPAS | 3 Harmoni dalam Ekosistem; 4 Air Sumber Kehidupan; 5 Daerahku yang Bersejarah; 6 Perubahan pada Diriku |
| english | Bahasa Inggris — English for Nusantara Kids | 4 A Market Day; 5 At the Library; 6 Reading a Lot of Stories |
| islam | Pendidikan Agama Islam dan Budi Pekerti | 6 Hidup Damai dalam Kebersamaan; 7 Ketika Kehidupan Telah Berhenti; 8 Senangnya Berteman; 9 Ibadah Haji dan Kurban; 10 Keteladanan Khulafaurasyidin |
| pancasila | Pendidikan Pancasila | 3 Keragaman Budaya Indonesiaku; 4 Aku dan Lingkungan Sekitarku |

## Pembagian IPAS sesuai instruksi pengguna

- Kelompok IPA: Bab 3 dan Bab 6.
- Kelompok IPS: Bab 4 dan Bab 5.

Nomor bab dipertahankan persis sesuai instruksi pengguna.

## Spesifikasi bank soal

- Minimal 40 soal latihan per mata pelajaran.
- Jenis soal: pilihan ganda, pilihan ganda kompleks, benar/salah.
- Sertakan soal HOTS berbasis analisis kasus, penerapan konsep, dan penalaran.
- Bank soal Arena dan simulasi PSAS harus memakai cakupan bab di atas saja.
- Setiap soal memiliki kunci jawaban dan pembahasan untuk evaluasi.
- ID soal harus unik dan stabil agar klaim XP/koin idempoten tetap aman.

## Catatan implementasi

Aplikasi saat ini masih memakai dua subject lama (Pendidikan Pancasila dan Fiqih) pada tipe data, UI, dan validasi Cloud Functions. Pembaruan kurikulum harus memperluas seluruh alur tersebut secara konsisten, bukan hanya mengganti konten di satu halaman. PR tetap dalam status draft dan perubahan ini tidak boleh digabung ke Production sebelum build, rules, dan pengujian akun Preview lolos.
