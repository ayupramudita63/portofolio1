# Panduan Portofolio

## Cara memakai
1. Buka `index.html` di browser untuk melihat hasilnya.
2. Edit teks langsung di `index.html` (cari tulisan "Nama Lengkap Anda", dll).
3. Ganti warna/font di bagian atas `style.css` (blok `:root`).
4. Taruh foto di `assets/foto.jpg` dan CV di `assets/CV.pdf`.
   Untuk foto, ikuti komentar di bawah `<div class="avatar">` pada index.html.
5. Untuk memasang online gratis: Netlify Drop (drag & drop folder), GitHub Pages, atau Vercel.

## Isi yang perlu dimasukkan
**Tentang**: 2–3 kalimat. Siapa kamu, bidang yang kamu tuju, kekuatan utama.

**Pengalaman** (urut dari terbaru): magang, organisasi, kepanitiaan, kerja paruh waktu, volunteer.
Tiap entri: posisi, nama organisasi, periode, 2–3 poin hasil.
Rumus poin: kata kerja + apa yang dikerjakan + angka hasil.
Contoh: "Memimpin 15 anggota menyelenggarakan 4 acara dengan 600+ peserta."

**Proyek**: 2–4 proyek terbaik (tugas kuliah, lomba, proyek pribadi). Tulis tujuan, peran kamu, hasil, dan tautan bukti.

**Pendidikan**: kampus, jurusan, IPK (jika bagus), beasiswa, mata kuliah relevan.

**Keahlian & penghargaan**: skill teknis, interpersonal, bahasa, sertifikat, lomba, beasiswa.

**Kontak**: email, LinkedIn, WhatsApp (opsional), tautan unduh CV.

**Tips**: pakai angka dan bukti, hindari klaim kosong seperti "pekerja keras". Tambah/hapus blok dengan menyalin satu `<li>` atau `<article>`.

## Perlu backend?
Tidak perlu. Website ini statis (HTML, CSS, JS) dan cukup di-hosting gratis.

Backend baru dibutuhkan jika kamu mau form kontak yang mengirim email dari website, panel admin untuk edit konten, atau penyimpanan data pengunjung.

### Langkah paling mudah (tanpa menulis backend)
Form kontak lewat layanan pihak ketiga, misalnya Formspree:
1. Daftar di formspree.io, buat form baru, salin URL endpoint.
2. Tambahkan di `index.html` bagian Kontak:
```html
<form action="https://formspree.io/f/KODE_ANDA" method="POST">
  <label>Nama <input name="nama" required></label>
  <label>Email <input type="email" name="email" required></label>
  <label>Pesan <textarea name="pesan" required></textarea></label>
  <button class="btn" type="submit">Kirim pesan</button>
</form>
```
3. Pesan akan masuk ke email kamu.

### Jika ingin backend sendiri
Node.js + Express + Nodemailer: buat endpoint POST /kontak yang menerima data form lalu mengirim email via SMTP. Deploy di Render atau Railway, simpan password di environment variable. Beri tahu saya jika kamu ingin saya buatkan.

## Banner proyek dengan mockup HP
Setiap proyek adalah satu blok `<article class="banner">` di index.html.
- **Screenshot**: simpan di folder `assets/` (contoh `proyek1-a.png`, `proyek1-b.png`) dengan nama yang sama seperti di `<img src>`. Selama file belum ada, HP menampilkan kotak placeholder berisi nama file.
- **Ukuran ideal**: rasio layar HP 9:19,5 (misal 1080x2340 px). Gambar lain tetap muat, tetapi dipotong otomatis dari bagian atas.
- **Proyek web/desktop**: ambil screenshot versi mobile lewat browser (F12, ikon ponsel, lalu screenshot).
- **Warna banner**: ubah `--c1` (warna dasar) dan `--c2` (warna sorot) pada atribut `style`.
- **Satu HP saja**: hapus salah satu `<div class="phone">`.
- **Menambah proyek**: salin satu blok `<article>` utuh, lalu ubah teks, warna, dan nama gambar. Tambahkan class `flip` agar HP berpindah ke sisi kiri.

## Banner proyek website (proyek 1 dan 2)
Dua banner pertama memakai mockup jendela browser dengan satu HP kecil yang menempel di pojok.
- Screenshot desktop: `assets/proyek1-web.png` dan `assets/proyek2-web.png` (rasio 16:10, misal 1600x1000 px).
- Screenshot mobile: `assets/proyek1-mobile.png` dan `assets/proyek2-mobile.png` (rasio 9:19,5).
- Teks alamat di bilah browser (`proyek-anda.com`) bisa diganti di index.html, pada `<span class="url">`.
- Jika proyek tidak punya versi mobile, hapus baris `<div class="mini-phone">...</div>`.

## Tombol dan halaman detail proyek
- Tombol di tiap banner proyek membuka `proyek.html?p=NOMOR` (halaman detail satu proyek).
- Isi halaman detail diedit di file `data-proyek.js` (ringkasan, peran, teknologi, hasil, gambar, tautan). Petunjuk ada di bagian atas file itu.
- Tombol tautan di halaman detail (demo, GitHub, laporan) baru muncul jika `url`-nya diisi.
- Tombol Unduh CV memerlukan file `assets/CV.pdf`.
- Tombol kontak: ganti email, link LinkedIn, dan nomor WhatsApp (format 62xxxxxxxxxx tanpa 0) di bagian `<section id="kontak">` pada index.html.

## Manual book (PDF) di halaman detail proyek
- Simpan file PDF di folder `assets/` dengan nama `manual-proyek1.pdf` sampai `manual-proyek7.pdf` (nomor sesuai urutan banner), atau ubah nama file di kolom `pdf` pada `data-proyek.js`.
- Halaman detail otomatis menampilkan PDF langsung di halaman, plus tombol "Buka di tab baru" dan "Unduh PDF".
- Di ponsel, PDF tidak ditampilkan langsung (sering tidak didukung browser ponsel), hanya kartu dengan tombol buka dan unduh.
- Jika file PDF belum ada saat situs dibuka lewat Live Server atau hosting, bagian Manual book otomatis disembunyikan.
- Kolom peran, teknologi, dan hasil di `data-proyek.js` sekarang kosong (`[]`) dan tidak ditampilkan. Isi jika ingin menambahkannya.
