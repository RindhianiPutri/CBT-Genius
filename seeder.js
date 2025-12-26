const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Soal = require('/model/soal'); // Panggil model yang sudah dibuat
const hubungkanDatabase = require('./konfigurasi/database');

// Load env vars
dotenv.config();

// Koneksi ke DB
hubungkanDatabase();

// Data Dummy Soal (Contoh 5 soal, idealnya buat lebih banyak)
const dataSoal = [
    {
        kategori: "Matematika",
        tingkat_kesulitan: "Mudah",
        pertanyaan: "Berapa hasil dari 25 x 4?",
        pilihan_jawaban: [
            { teks: "50", kode: "A" },
            { teks: "100", kode: "B" }, // Jawaban Benar
            { teks: "75", kode: "C" },
            { teks: "125", kode: "D" }
        ],
        kunci_jawaban: "B"
    },
    {
        kategori: "Matematika",
        tingkat_kesulitan: "Mudah",
        pertanyaan: "Akar kuadrat dari 144 adalah...",
        pilihan_jawaban: [
            { teks: "10", kode: "A" },
            { teks: "11", kode: "B" },
            { teks: "12", kode: "C" }, // Jawaban Benar
            { teks: "14", kode: "D" }
        ],
        kunci_jawaban: "C"
    },
    {
        kategori: "Fisika",
        tingkat_kesulitan: "Sulit",
        pertanyaan: "Hukum Newton I dikenal juga sebagai hukum...",
        pilihan_jawaban: [
            { teks: "Kelembaman", kode: "A" }, // Jawaban Benar
            { teks: "Aksi Reaksi", kode: "B" },
            { teks: "Gravitasi", kode: "C" },
            { teks: "Kekekalan Energi", kode: "D" }
        ],
        kunci_jawaban: "A"
    },
    {
        kategori: "Komputer",
        tingkat_kesulitan: "Sedang",
        pertanyaan: "Protokol standar untuk pengiriman email adalah...",
        pilihan_jawaban: [
            { teks: "HTTP", kode: "A" },
            { teks: "FTP", kode: "B" },
            { teks: "SMTP", kode: "C" }, // Jawaban Benar
            { teks: "TCP/IP", kode: "D" }
        ],
        kunci_jawaban: "C"
    }
];

// Fungsi Import Data
const imporData = async () => {
    try {
        await Soal.deleteMany(); // Hapus data lama biar bersih
        await Soal.insertMany(dataSoal); // Masukkan data baru
        console.log('Data Soal Berhasil Diimpor ke MongoDB!');
        process.exit();
    } catch (galat) {
        console.error(`${galat}`);
        process.exit(1);
    }
};

imporData();