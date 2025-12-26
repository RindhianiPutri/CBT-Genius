# 🧑‍💻 CBT-Genius: Aplikasi Ujian Online Berbasis Web

**Integrasi AI (Groq AI) & Pengawasan Real-Time**  
Rindhiani Putri - 23343017  
Whenny Zenica - 23343022  
Program Studi Informatika, Departemen Teknik Elektronika  
Fakultas Teknik, Universitas Negeri Padang  

## 📚 Landasan Teori
- **CBT & E-Learning:** Sistem ujian berbasis komputer meningkatkan efisiensi dan pengalaman pengguna.  
- **Pemrograman Jaringan:** RESTful API & WebSocket mendukung komunikasi klien-server real-time.  
- **Backend & Database:** Node.js + Express.js dengan MongoDB sebagai basis data NoSQL.  
- **Integrasi AI:** Groq AI digunakan untuk tutor interaktif dan pengawasan.  
- **Email Otomatis:** Pengiriman hasil ujian menggunakan protokol SMTP.

### A. Rincian Aplikasi
CBT-Genius memungkinkan siswa:
- Registrasi & login akun
- Mengikuti ujian olimpiade
- Konsultasi dengan AI Tutor
- Menerima nilai & sertifikat otomatis

### B. Cara Kerja
1. **Registrasi & Login**  
   Data tersimpan di MongoDB, login diverifikasi sebelum akses dashboard.
2. **Dashboard Siswa**  
   Menampilkan info ujian, jumlah soal, durasi, dan AI Tutor.
3. **Pelaksanaan Ujian**  
   Soal diambil acak dari database, dijawab secara online.
4. **Interaksi Tutor AI**  
   Chatbot berbasis Groq AI untuk tanya materi olimpiade.
5. **Penilaian & Pelaporan**  
   Skor dihitung otomatis, dikirim via email.

### C. Implementasi Teknis
- **Backend:** Node.js + Express.js, arsitektur MVC  
- **Database:** MongoDB (NoSQL)  
- **Frontend:** HTML + JavaScript  
- **Integrasi AI:** Groq AI API  
- **Email:** Nodemailer, SMTP  
- **Real-Time Monitoring:** Socket.IO  

### D. Menu Aplikasi
| No | Menu | File Terkait | Fungsi |
|----|------|--------------|--------|
| 1  | Login | login.html | Autentikasi pengguna |
| 2  | Registrasi | register.html | Pendaftaran akun siswa |
| 3  | Dashboard | dashboard.html | Menampilkan info ujian |
| 4  | Mulai Ujian | ujian.html | Media pengerjaan soal |
| 5  | Konsultasi AI | konsultasi.html | Interaksi tutor AI |
| 6  | Hasil Ujian | hasil.html | Menampilkan nilai akhir |

### E. Fitur Utama
1. **Autentikasi Pengguna** → login & register via MongoDB  
2. **Pengambilan Soal Otomatis** → soal acak untuk fairness  
3. **Ujian Online (CBT)** → soal pilihan ganda olimpiade  
4. **Konsultasi Tutor AI (Groq AI)** → chatbot pembelajaran interaktif  
5. **Pengiriman Nilai via Email** → otomatis dengan Nodemailer  
6. **Pengawasan Real-Time** → Socket.IO untuk deteksi aktivitas mencurigakan  





