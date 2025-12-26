const mongoose = require('mongoose');

const SkemaSoal = new mongoose.Schema({
    kategori: {
        type: String, // Misal: "Matematika", "Fisika"
        required: true
    },
    tingkat_kesulitan: {
        type: String, // Misal: "Mudah", "Sulit"
        required: true
    },
    pertanyaan: {
        type: String,
        required: true
    },
    pilihan_jawaban: [{ 
        // Array berisi pilihan A, B, C, D
        teks: String,
        kode: String // A, B, C, D
    }],
    kunci_jawaban: {
        type: String, // Misal: "A"
        required: true
    },
    dibuat_pada: {
        type: Date,
        default: Date.now
    }
});

// Ekspor model dengan nama 'Soal'
module.exports = mongoose.model('Soal', SkemaSoal);