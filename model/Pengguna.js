const mongoose = require('mongoose');

const skemaPengguna = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Di dunia nyata ini harus di-hash (dienkripsi)
    nama_lengkap: { type: String, required: true },
    sekolah: { type: String, required: true }
});

module.exports = mongoose.model('Pengguna', skemaPengguna);