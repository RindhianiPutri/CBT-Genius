const mongoose = require('mongoose');

// Fungsi untuk menghubungkan ke database
const hubungkanDatabase = async () => {
    try {
        const koneksi = await mongoose.connect('mongodb+srv://whenny_db_pemjar:whenny_db_pemjar@cluster0.pmvwpnw.mongodb.net/?appName=Cluster0', {
            // useNewUrlParser dan useUnifiedTopology sudah default di versi baru, tapi aman jika tetap ada
        });
        
        console.log(`Sukses terhubung ke Database MongoDB: ${koneksi.connection.host}`);
    } catch (galat) {
        console.error(`Gagal terhubung ke database: ${galat.message}`);
        process.exit(1); 
    }
};

// --- PASTIKAN BARIS INI ADA! ---
module.exports = hubungkanDatabase;