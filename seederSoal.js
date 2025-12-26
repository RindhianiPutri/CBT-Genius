// File: seederSoal.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const hubungkanDatabase = require('./konfigurasi/database');

// Definisikan Skema Soal (Inline saja biar cepat)
const skemaSoal = new mongoose.Schema({
    pertanyaan: String,
    pilihan_jawaban: [{ kode: String, teks: String }],
    kunci_jawaban: String,
    kategori: String
});
const Soal = mongoose.model('Soal', skemaSoal);

dotenv.config();
hubungkanDatabase();

const dataSoal = [
    { pertanyaan: "Planet terdekat dari Matahari adalah?", pilihan_jawaban: [{kode:"A", teks:"Venus"}, {kode:"B", teks:"Merkurius"}, {kode:"C", teks:"Mars"}, {kode:"D", teks:"Bumi"}], kunci_jawaban: "B", kategori: "Astronomi" },
    { pertanyaan: "Rumus kimia air adalah?", pilihan_jawaban: [{kode:"A", teks:"H2O"}, {kode:"B", teks:"CO2"}, {kode:"C", teks:"O2"}, {kode:"D", teks:"NaCl"}], kunci_jawaban: "A", kategori: "Kimia" },
    { pertanyaan: "Hewan yang memakan daging disebut?", pilihan_jawaban: [{kode:"A", teks:"Herbivora"}, {kode:"B", teks:"Omnivora"}, {kode:"C", teks:"Karnivora"}, {kode:"D", teks:"Insectivora"}], kunci_jawaban: "C", kategori: "Biologi" },
    { pertanyaan: "Ibukota Indonesia yang baru direncanakan di?", pilihan_jawaban: [{kode:"A", teks:"Jakarta"}, {kode:"B", teks:"Surabaya"}, {kode:"C", teks:"Nusantara"}, {kode:"D", teks:"Bandung"}], kunci_jawaban: "C", kategori: "Umum" },
    { pertanyaan: "Satuan kuat arus listrik adalah?", pilihan_jawaban: [{kode:"A", teks:"Volt"}, {kode:"B", teks:"Ampere"}, {kode:"C", teks:"Watt"}, {kode:"D", teks:"Ohm"}], kunci_jawaban: "B", kategori: "Fisika" },
    { pertanyaan: "Bagian sel yang berfungsi sebagai pembangkit energi adalah?", pilihan_jawaban: [{kode:"A", teks:"Inti Sel"}, {kode:"B", teks:"Mitokondria"}, {kode:"C", teks:"Ribosom"}, {kode:"D", teks:"Sitoplasma"}], kunci_jawaban: "B", kategori: "Biologi" },
    { pertanyaan: "Gas yang kita hirup untuk bernapas adalah?", pilihan_jawaban: [{kode:"A", teks:"Nitrogen"}, {kode:"B", teks:"Oksigen"}, {kode:"C", teks:"Karbon Dioksida"}, {kode:"D", teks:"Helium"}], kunci_jawaban: "B", kategori: "Biologi" },
    { pertanyaan: "Berapa hasil dari 7 x 8?", pilihan_jawaban: [{kode:"A", teks:"54"}, {kode:"B", teks:"56"}, {kode:"C", teks:"58"}, {kode:"D", teks:"60"}], kunci_jawaban: "B", kategori: "Matematika" },
    { pertanyaan: "Benua terbesar di dunia adalah?", pilihan_jawaban: [{kode:"A", teks:"Afrika"}, {kode:"B", teks:"Eropa"}, {kode:"C", teks:"Asia"}, {kode:"D", teks:"Amerika"}], kunci_jawaban: "C", kategori: "Geografi" },
    { pertanyaan: "Siapa penemu lampu pijar?", pilihan_jawaban: [{kode:"A", teks:"Albert Einstein"}, {kode:"B", teks:"Thomas Edison"}, {kode:"C", teks:"Nikola Tesla"}, {kode:"D", teks:"Alexander Graham Bell"}], kunci_jawaban: "B", kategori: "Sejarah" },
    { pertanyaan: "Simbol unsur Emas adalah?", pilihan_jawaban: [{kode:"A", teks:"Au"}, {kode:"B", teks:"Ag"}, {kode:"C", teks:"Fe"}, {kode:"D", teks:"Cu"}], kunci_jawaban: "A", kategori: "Kimia" },
    { pertanyaan: "Hewan amfibi hidup di?", pilihan_jawaban: [{kode:"A", teks:"Darat saja"}, {kode:"B", teks:"Air saja"}, {kode:"C", teks:"Darat dan Air"}, {kode:"D", teks:"Udara"}], kunci_jawaban: "C", kategori: "Biologi" },
    { pertanyaan: "Alat untuk mengukur gempa bumi disebut?", pilihan_jawaban: [{kode:"A", teks:"Termometer"}, {kode:"B", teks:"Barometer"}, {kode:"C", teks:"Seismograf"}, {kode:"D", teks:"Anemometer"}], kunci_jawaban: "C", kategori: "Geografi" },
    { pertanyaan: "Negara yang memiliki menara Eiffel adalah?", pilihan_jawaban: [{kode:"A", teks:"Inggris"}, {kode:"B", teks:"Italia"}, {kode:"C", teks:"Jerman"}, {kode:"D", teks:"Prancis"}], kunci_jawaban: "D", kategori: "Umum" },
    { pertanyaan: "Berapa derajat titik didih air?", pilihan_jawaban: [{kode:"A", teks:"90 C"}, {kode:"B", teks:"100 C"}, {kode:"C", teks:"110 C"}, {kode:"D", teks:"120 C"}], kunci_jawaban: "B", kategori: "Fisika" }
];

const importData = async () => {
    try {
        await Soal.deleteMany(); // Hapus soal lama
        await Soal.insertMany(dataSoal);
        console.log('✅ 15 Soal Berhasil Masuk!');
        process.exit();
    } catch (error) {
        console.error('❌ Gagal:', error);
        process.exit(1);
    }
};

importData();