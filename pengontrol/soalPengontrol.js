// File: pengontrol/soalPengontrol.js
const Soal = require('../model/Soal');

exports.ambilSoalOtomatis = async (permintaan, respon) => {
    try {
        // Ambil kategori dari link (misal: ?kategori=Matematika)
        const kategoriDicari = permintaan.query.kategori;
        
        let kriteria = {};
        if (kategoriDicari) {
            kriteria = { kategori: kategoriDicari };
        }

        // AGGREGATE: Fitur MongoDB untuk mengacak data
        const soalAcak = await Soal.aggregate([
            { $match: kriteria },     // Filter kategori
            { $sample: { size: 10 } } // Ambil 10 acak
        ]);

        respon.status(200).json({
            sukses: true,
            pesan: "Berhasil mengambil soal otomatis",
            data: soalAcak
        });

    } catch (kesalahan) {
        respon.status(500).json({
            sukses: false,
            pesan: "Gagal mengambil soal",
            error: kesalahan.message
        });
    }
};