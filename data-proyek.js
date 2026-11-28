/* =====================================================================
   DATA HALAMAN DETAIL PROYEK
   Edit isi di bawah ini. Setiap proyek = satu blok { ... }.
   - ringkasan : paragraf penjelasan proyek
   - pdf       : lokasi file manual book di folder assets/ (kosongkan "" jika tidak ada).
                 Halaman detail menampilkan PDF langsung + tombol buka/unduh.
   - peran, teknologi, hasil : daftar poin (kosong [] = bagian itu disembunyikan; isi jika ingin ditampilkan)
   - gambar    : daftar file di folder assets/ (boleh lebih dari satu)
   - tautan    : tombol di bagian atas halaman detail. Isi "url" agar tombol muncul
                 (contoh: "https://github.com/akun/repo"). Url kosong = tombol disembunyikan.
   Tombol "Lihat Detail" di halaman utama otomatis membuka proyek.html?p=NOMOR
   ===================================================================== */
const PROYEK = [
  {
    "id": 1,
    "judul": "Aplikasi Desktop SIPUM",
    "jenis": [
      "Desktop",
      "SIPUM",
      "UMKM"
    ],
    "periode": "Sept 2023 - Des 2023",
    "c1": "#5A1A31",
    "c2": "#9C4A64",
    "ringkasan": "Aplikasi berbasis Desktop yang dirancang untuk pembukuan UMKM makanan martalum (Martabak Lumpia). \n\nSaya sebagai System Analyst, menganalisis kebutuhan pengguna untuk aplikasi pembukuan (SIPUM) berbasis desktop, membuat desain UI/UX mengatur tata letak antarmuka tampilan visual menggunakan canva, merancang dan membangun program perangkat lunak bagian transaksi penjualan pada aplikasi pembukuan (SIPUM) menggunakan Bahasa Pemrograman Java dan software NetBeans 18. ",
    "gambar": [
      "assets/proyek1.png"
    ],
    "pdf": "assets/Tampilan SIPUM.pdf"
  },
  {
    "id": 2,
    "judul": "Aplikasi Desktop SCANDYLAND",
    "jenis": [
      "Desktop",
      "SCANDYLAND",
      "UMKM"
    ],
    "periode": "Feb 2024 - Jun 2024",
    "c1": "#4A2542",
    "c2": "#86507C",
    "ringkasan": "Aplikasi Laundry berbasis Desktop yang dirancang untuk membantu pengelolaan data dan transaksi penjualan di sebuah bisnis/UMKM. \n\nSaya sebagai Project Owner, memberikan visi dan tujuan proyek, membiayai proyek, memastikan proyek berhasil sesuai dengan tujuan yang ditetapkan, dan mengorganisir setiap pertemuan seperti Daily Scrum, Planning Cost dan Sprint Planning menggunakan Microsoft Project dan Exel. Membangun program perangkat lunak bagian transaksi penjualan berbasis Desktop pada aplikasi Scandyland menggunakan Bahasa Pemrograman Java dan software NetBeans 18. ",
    "gambar": [
      "assets/proyek2.png"
    ],
    "pdf": "assets/Manual_Book_SCANDYLAND.pdf"
  },
  {
    "id": 3,
    "judul": "Aplikasi E-Lades V 1.0",
    "jenis": [
      "Mobile",
      "E-Lades",
      "Persuratan"
    ],
    "periode": "Sept 2024 - Des 2024",
    "c1": "#1F3F45",
    "c2": "#4F8088",
    "ringkasan": "Aplikasi E-Lades (E-Layang Desa) versi 1.0 merupakan aplikasi Persuratan Desa. Aplikasi ini berbasis mobile dan website. \n\nSaya sebagai Quality Assurance, menguji Perangkat Lunak (Software) untuk memastikan kualitas, keandalan, dan fungsionalitasnya sebelum aplikasi dirilis. Menuliskan Test Case, Mengidentifikasi dan melaporkan Bug, dan Menganalisis hasil pengujian. Untuk mentester Web menggunakan Katalon Studio dan Mobile nya tester manual. ",
    "gambar": [
      "assets/proyek3.png"
    ],
    "pdf": "assets/Manual Book [E-LaDes 1.0].pdf"
  },
  {
    "id": 4,
    "judul": "Aplikasi E-Lades V 2.0",
    "jenis": [
      "Mobile",
      "E-Lades",
      "Persuratan"
    ],
    "periode": "Feb 2025 - Mei 2025",
    "c1": "#5A4220",
    "c2": "#A8854A",
    "ringkasan": "Aplikasi E-Lades (E-Layang Desa) versi 2.0 merupakan aplikasi Persuratan Desa untuk memudahkan masyarakat dalam pengajuan surat.\n\nSaya sebagai Quality Assurance, Menguji Perangkat Lunak (Software) untuk memastikan kualitas, keandalan, dan fungsionalitasnya sebelum aplikasi dirilis. Menuliskan Test Case, Mengidentifikasi dan melaporkan Bug, dan Menganalisis hasil pengjian ",
    "gambar": [
      "assets/proyek4.png"
    ],
    "pdf": "assets/Manual Book [E-LaDes 2.0].pdf"
  },
  {
    "id": 5,
    "judul": "Aplikasi Mobile MangoSort",
    "jenis": [
      "Mobile",
      "MangoSort",
      "IoT"
    ],
    "periode": "Sept 2025 - Des 2025",
    "c1": "#5A1A31",
    "c2": "#9C4A64",
    "ringkasan": "Aplikasi Mango Sort merupakan aplikasi Sortir mangga, aplikasi ini berbasis mobile. \n\nSaya sebagai Perancangan Sistem, Quality Assurance. Menguji Perangkat Lunak (Software) untuk memastikan kualitas, keandalan, dan fungsionalitasnya sebelum aplikasi dirilis. Menuliskan Test Case, Mengidentifikasi dan melaporkan Bug, dan Menganalisis hasil pengujian. Selain itu menyusun RPP (Rencana Pelaksanaan Proyek) sebagai dokumen perencanaan yang menjelaskan bagaimana proyek akan dilaksanakan dari awal hingga selesai, RPP merupakan peta jalan proyek yang membantu memastikan kegiatan berjalan terarah, efisien, terorganisir dan mencapai hasil yang diharapkan client. ",
    "gambar": [
      "assets/proyek5.png"
    ],
    "pdf": "assets/Manual Book MangoSort.pdf"
  },
  {
    "id": 6,
    "judul": "Website DontBe-DO",
    "jenis": [
      "Website",
      "DontBe-DO",
      "Drop-Out"
    ],
    "periode": "Feb 2026 - Jun 2026",
    "c1": "#1F3F45",
    "c2": "#4F8088",
    "ringkasan": "DontBe-DO (Don't Be Drop Out) dikembangkan sebagai aplikasi berbasis web yang memanfaatkan teknologi Machine Learning untuk memprediksi tingkat risiko drop-out mahasiswa. \n\nSaya sebagai UI/UX, Bertanggung jawab dalam merancang desain antarmuka (UI) aplikasi web DontBe-DO menggunakan Figma. Menyusun tata letak, pemilihan warna, tipografi, ikon, serta komponen visual agar tampilan aplikasi menarik dan konsisten. Membuat wireframe dan desain antarmuka sebagai gambaran sebelum tahap pengembangan. Merancang alur navigasi dan interaksi pengguna agar fitur aplikasi mudah dipahami dan digunakan. Berkolaborasi dengan tim pengembang untuk memastikan desain sesuai dengan kebutuhan dan fungsionalitas aplikasi. ",
    "gambar": [
      "assets/proyek6.png"
    ],
    "pdf": "assets/Panduan Penggunaan DontBe-DO.pdf"
  },
  {
    "id": 7,
    "judul": "Aplikasi Pemesanan Coffee",
    "jenis": [
      "Mobile",
      "CoffeePaste",
      "POS"
    ],
    "periode": "Sept 2026 - Nov 2026",
    "c1": "#4A2542",
    "c2": "#86507C",
    "ringkasan": "Aplikasi mobile untuk pelanggan Coffee Paste yang menyediakan layanan pemesanan produk secara digital, mulai dari melihat menu hingga proses checkout, dengan integrasi sistem Point of Sale (POS). \n\nSaya sebagai FrontEnd Mobile, Bertanggung jawab dalam mengembangkan antarmuka aplikasi mobile Coffee Paste untuk pelanggan menggunakan Flutter dan bahasa pemrograman Dart. Mengimplementasikan desain UI ke dalam tampilan aplikasi, meliputi halaman beranda, daftar menu, detail produk, keranjang, checkout, dan profil pengguna. Menyesuaikan tata letak, navigasi, dan komponen visual agar aplikasi mudah digunakan dan memiliki tampilan yang konsisten.",
    "peran": [],
    "teknologi": [],
    "hasil": [],
    "gambar": [
      "assets/proyek7.jpg"
    ],
    "tautan": [
      {
        "label": "Unduh APK",
        "url": "assets/Coffee Paste.apk",
        "unduh": true
      },
    ],
    "pdf": ""
  }
];
