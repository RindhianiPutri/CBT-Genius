// File: seederUser.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// --- PERBAIKAN DI SINI: Pakai titik (.) dan huruf besar (Pengguna) ---
const Pengguna = require('/model/pengguna'); 
// ---------------------------------------------------------------------

const hubungkanDatabase = require('./konfigurasi/database');

dotenv.config();
hubungkanDatabase();

const dataSiswa = [
    {
        username: "siswa1",
        password: "123",
        nama_lengkap: "Budi Santoso",
        sekolah: "SMAN 1 Jakarta"
    },
    {
        username: "siswa2",
        password: "123",
        nama_lengkap: "Siti Aminah",
        sekolah: "SMA Harapan Bangsa"
    },
    {
        username: "reza",
        password: "kopi",
        nama_lengkap: "Reza Rahardian",
        sekolah: "SMK Telkom"
    }
];

const importData = async () => {
    try {
        await Pengguna.deleteMany(); // Hapus data lama biar bersih
        await Pengguna.insertMany(dataSiswa);
        console.log('✅ Data Siswa Berhasil Masuk ke MongoDB!');
        process.exit();
    } catch (error) {
        console.error('❌ Gagal:', error);
        process.exit(1);
    }
};

importData();