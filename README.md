# Raja Surya Sinaga — Personal Portfolio

Website portofolio profesional milik **Raja Surya Sinaga**, lulusan D3 Sistem Informasi Telkom University (IPK 3,50 / 4,00) dengan fokus karier sebagai **Backend Developer**, **Laravel Developer**, dan **Junior Full Stack Developer**.

Website ini dibangun menggunakan HTML5, Tailwind CSS (via CDN), Vanilla JavaScript, serta pustaka animasi modern (GSAP, Lenis Smooth Scroll) dengan arsitektur static web yang ringan, cepat, modular, dan sepenuhnya kompatibel dengan deployment GitHub Pages maupun Netlify.

---

## 📁 Struktur Direktori Bersih (Production-Ready)

```text
Web_Portofolio/
│
├── index.html                                 # File utama website portofolio
│
├── assets/                                    # Direktori aset statis website
│   │
│   ├── css/                                   # Stylesheet eksternal
│   │   └── style.css                          # Custom CSS (Deep Midnight Navy tokens, Bento Grid, hairline cards, scrollbar)
│   │
│   ├── js/                                    # Skrip JavaScript eksternal
│   │   ├── tailwind.config.js                 # Konfigurasi kustom tema font & warna Tailwind
│   │   ├── motion.js                          # GSAP 3.15.1, ScrollTrigger, Flip & Lenis 1.3.28 ticker sync & tilt
│   │   └── main.js                            # Logika UI interaktif (Flip skills filter, modal, counter, typing, drawer)
│   │
│   ├── images/                                # Seluruh aset visual & gambar
│   │   ├── profile/                           # Foto profil
│   │   │   ├── profile.jpg                    # Foto profil utama (Hero & About Me)
│   │   │   └── Profile_biru.jpeg              # Foto profil alternatif (Latar belakang biru / OG image)
│   │   │
│   │   ├── projects/                          # Screenshot / Banner Featured Projects
│   │   │   ├── Project_Sakative.png           # SAKATIVE Creative Agency
│   │   │   ├── Chatbot_Project.png            # Chatbot Pakcoy Shield
│   │   │   ├── Project_Fortopolio.png         # Portfolio Sindi Veronika Safitri Sinaga
│   │   │   └── Project_Website_Gopi.png       # Portfolio Gopi Setiawan Sihombing
│   │   │
│   │   ├── certificates/                      # Sertifikasi Profesional
│   │   │   ├── Google_ai.jpg                  # Google AI Professional Certificate
│   │   │   ├── Google_Auto.jpg                # Google IT Automation with Python
│   │   │   ├── Google_Data.jpg                # Google Data Analysis with Python
│   │   │   └── Toefly_Raja.jpg                # English Proficiency Test (TOEFL)
│   │   │
│   │   └── achievements/                      # Penghargaan & Prestasi Non-Akademik (Taekwondo)
│   │       ├── Juara_1_Liga_Pelajar_2024.jpg
│   │       ├── Juara_1_7Pyongwon_2024.jpg
│   │       ├── Juara_1_Bandung_Tekstil_2024.jpeg
│   │       ├── Juara_1_UIN_Championship_2024.jpg
│   │       └── Juara_2_BOTB_Bandung_2025.jpg
│   │
│   └── documents/                             # Dokumen resmi
│       └── cv/                                # Berkas Curriculum Vitae (PDF)
│           └── Raja Surya Sinaga_CV.pdf       # CV asli & terbaru (terhubung ke tombol Download CV)
│
└── README.md                                  # Dokumentasi project
```

---

## 🎯 Fungsi Setiap Folder

- **`assets/css/`**: Menyimpan stylesheet kustom eksternal terpisah (`style.css`), menjaga `index.html` tetap bersih dan rapi.
- **`assets/js/`**: Menyimpan seluruh konfigurasi (`tailwind.config.js`) dan logika skrip interaktif (`main.js`).
- **`assets/images/profile/`**: Menyimpan foto profil personal untuk bagian Hero, About Me, dan Open Graph social card.
- **`assets/images/projects/`**: Menyimpan banner screenshot beresolusi tinggi untuk proyek-proyek unggulan (*Featured Projects*).
- **`assets/images/certificates/`**: Menyimpan dokumen sertifikasi profesional IT (Google Career Certificates, TOEFL).
- **`assets/images/achievements/`**: Menyimpan bukti sertifikat penghargaan kejuaraan Taekwondo.
- **`assets/documents/cv/`**: Menyimpan berkas Curriculum Vitae resmi dalam format PDF asli.

---

## 📄 Lokasi Berkas Utama

- **File CV Utama:**  
  `assets/documents/cv/Raja Surya Sinaga_CV.pdf`  
  *(Dihubungkan ke seluruh tombol "Download CV" di Navbar, Hero, dan Footer dengan atribut `download="Raja Surya Sinaga_CV.pdf"`)*.
- **Gambar Proyek:**  
  `assets/images/projects/`
- **Sertifikat IT & Bahasa:**  
  `assets/images/certificates/`
- **Penghargaan Taekwondo:**  
  `assets/images/achievements/`
- **Styles & Scripts:**  
  `assets/css/style.css`, `assets/js/tailwind.config.js`, `assets/js/main.js`

---

## 🚀 Cara Menjalankan Secara Lokal

Website ini merupakan **Static Web Application** murni, sehingga tidak memerlukan Node.js build process, PHP server, maupun database untuk dijalankan.

### Opsi 1: Buka Langsung di Browser
Cukup klik ganda (double-click) berkas `index.html` pada file manager Anda, atau buka melalui peramban web (Chrome, Edge, Firefox, Safari).

### Opsi 2: Menggunakan Local Web Server (Direkomendasikan)
Untuk pengalaman simulasi lingkungan web server yang optimal:

- **Menggunakan VS Code Live Server:**  
  Buka folder project di VS Code, klik kanan pada `index.html` lalu pilih **"Open with Live Server"**.
- **Menggunakan Python HTTP Server:**  
  Buka terminal pada direktori project, lalu jalankan:
  ```bash
  python -m http.server 3000
  ```
  Buka peramban di `http://localhost:3000`.
- **Menggunakan Node.js `npx serve`:**  
  ```bash
  npx serve .
  ```

---

## 🌐 Informasi Deployment (GitHub & Netlify)

Website ini dirancang siap pakai (*production-ready*) untuk hosting statis:

1. **GitHub Repository:**
   - Semua path berkas telah menggunakan format relatif (`assets/...`), bebas dari absolute path sistem operasi lokal.
   - Penamaan berkas telah diselaraskan dengan standar *case-sensitive* agar kompatibel penuh dengan lingkungan server Linux.
2. **Netlify Deployment:**
   - **Publish directory:** `.` (atau biarkan kosong / root direktori).
   - **Build command:** *(kosongkan, tidak memerlukan build command)*.
   - Karena `index.html` berada tepat di root, Netlify akan langsung mendeteksi dan menayangkan website secara otomatis tanpa konfigurasi rumit.
