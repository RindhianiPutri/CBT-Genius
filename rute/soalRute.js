const express = require('express');
const router = express.Router();
const Soal = require('../model/Soal'); // Sesuaikan path model Anda

// API: AMBIL SOAL OTOMATIS
router.get('/soal-otomatis', async (req, res) => {
    try {
        // PERUBAHAN DI SINI: Ganti size jadi 15
        const soalAcak = await Soal.aggregate([ { $sample: { size: 15 } } ]);
        
        res.json({ sukses: true, data: soalAcak });
    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
});

module.exports = router;