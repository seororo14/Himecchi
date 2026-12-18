# PSAS Kelas 5 — Cakupan Kurikulum Pengganti

Semua materi, latihan, simulasi PSAS, dan konten game lama diganti dengan cakupan berikut. Data akun dan ekonomi Firebase (XP, koin, inventaris avatar, pencapaian, dan leaderboard) dipertahankan.

| Subject ID | Mata pelajaran | Bab sesuai buku sumber |
|---|---|---|
| indonesia | Bahasa Indonesia — Bergerak Bersama (Edisi Revisi) | 4 Belajar Berwirausaha; 5 Cinta Indonesia; 6 Sayangi Bumi |
| ipas | IPAS | IPA: Bab 3 Harmoni dalam Ekosistem dan Bab 6 Perubahan pada Diriku. IPS: Bab 4 Air Sumber Kehidupan dan Bab 5 Daerahku yang Bersejarah. Nomor bab dipertahankan persis sesuai instruksi pengguna. |
| english | Bahasa Inggris — English for Nusantara | 4 A Market Day; 5 At the Library; 6 Reading a Lot of Stories |
| islam | Pendidikan Agama Islam dan Budi Pekerti | 6 Hidup Damai dalam Kebersamaan; 7 Ketika Kehidupan Telah Berhenti; 8 Senangnya Berteman; 9 Ibadah Haji dan Kurban; 10 Keteladanan Khulafaurasyidin |
| pancasila | Pendidikan Pancasila | 3 Keragaman Budaya Indonesiaku; 4 Aku dan Lingkungan Sekitarku |

## Spesifikasi bank soal

- Minimal 40 soal latihan per mata pelajaran (sekurang-kurangnya 200 soal total).
- Setiap mata pelajaran harus memiliki soal pilihan ganda, pilihan ganda kompleks (lebih dari satu jawaban benar), dan benar/salah.
- Sertakan soal HOTS berbasis analisis kasus, penerapan konsep, evaluasi pilihan, dan penalaran.
- Latihan bab harus mengacu pada bab yang ditetapkan untuk mata pelajaran tersebut.
- Simulasi PSAS menggunakan soal dari cakupan yang sama dan mengukur semua bab yang ditetapkan.
- Bank soal Arena/game hanya mengambil soal dari lima mata pelajaran dan bab yang ditetapkan.
- Setiap soal memiliki ID unik dan stabil, kunci jawaban, serta pembahasan.
- Untuk pilihan ganda kompleks, penilaian harus memeriksa himpunan jawaban benar secara tepat; untuk benar/salah, jawaban boolean harus diperiksa secara tepat.
- Semua jawaban dan reward harus diverifikasi di Cloud Functions. Jangan mempercayai skor, XP, atau koin yang dikirim browser.

## Migrasi data dan keselamatan

- Pertahankan akun, profil, XP, koin, inventaris avatar, pencapaian, dan leaderboard siswa.
- Progres bab lama tidak boleh otomatis dianggap sebagai penyelesaian bab baru. Simpan data historisnya, tetapi gunakan ID bab baru untuk progres kurikulum baru.
- Klaim XP/koin harus memakai ID soal baru yang stabil agar soal kurikulum baru dapat memberi reward sekali sesuai aturan server.
- Jangan menghapus koleksi Firestore siswa.
- Jangan menayangkan ke Production sampai build, tes tipe, tes fungsi Cloud Functions, validasi Firestore Rules, dan uji end-to-end Preview berhasil.

## Catatan implementasi

Aplikasi sebelumnya memakai dua subject lama (Pendidikan Pancasila dan Fiqih) dengan soal pilihan tunggal. Implementasi pengganti harus memperluas tipe subject, struktur topik, skema jawaban, tampilan materi, bank soal latihan/Arena/PSAS, pemetaan progress, dan validasi server secara konsisten. Jangan hanya mengganti label mata pelajaran.
