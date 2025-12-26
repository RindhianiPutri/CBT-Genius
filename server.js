const ekspres = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http'); 
const { Server } = require('socket.io'); 
const nodemailer = require('nodemailer');
const path = require('path');
const Groq = require("groq-sdk");

const hubungkanDatabase = require('./konfigurasi/database');
const soalRute = require('./rute/soalRute');
const Pengguna = require('./model/Pengguna'); 

// 1. AKTIFKAN DOTENV (Wajib paling atas)
dotenv.config();

const aplikasi = ekspres();
const server = http.createServer(aplikasi); 
const io = new Server(server); 

// --- KONFIGURASI GROQ AI ---
// Mengambil kunci dari file .env
const groq = new Groq({ 
    apiKey: process.env.GROQ_API_KEY 
});

// Middleware
aplikasi.use(cors());
aplikasi.use(ekspres.json());
aplikasi.use(ekspres.static('publik')); 

hubungkanDatabase();
aplikasi.use('/api', soalRute);

// --- NAVIGASI HALAMAN ---
aplikasi.get('/', (req, res) => res.sendFile(path.join(__dirname, 'publik', 'login.html')));
aplikasi.get('/daftar', (req, res) => res.sendFile(path.join(__dirname, 'publik', 'register.html')));
aplikasi.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'publik', 'dashboard.html')));
aplikasi.get('/mulai-ujian', (req, res) => res.sendFile(path.join(__dirname, 'publik', 'ujian.html')));
aplikasi.get('/lihat-hasil', (req, res) => res.sendFile(path.join(__dirname, 'publik', 'hasil.html')));
aplikasi.get('/konsultasi', (req, res) => res.sendFile(path.join(__dirname, 'publik', 'konsultasi.html')));

// --- API LOGIN ---
aplikasi.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await Pengguna.findOne({ username });
        if (!user || user.password !== password) return res.status(400).json({ sukses: false, pesan: "Username/Password salah!" });
        res.json({ sukses: true, data: { nama: user.nama_lengkap, sekolah: user.sekolah } });
    } catch (e) { res.status(500).json({ sukses: false }); }
});

// --- API REGISTER ---
aplikasi.post('/api/register', async (req, res) => {
    try {
        const { username, password, nama_lengkap, sekolah } = req.body;
        if (await Pengguna.findOne({ username })) return res.status(400).json({ sukses: false, pesan: "Username sudah ada!" });
        await new Pengguna({ username, password, nama_lengkap, sekolah }).save();
        res.json({ sukses: true });
    } catch (e) { res.status(500).json({ sukses: false }); }
});

// --- API KIRIM EMAIL (Mengambil password dari .env) ---
aplikasi.post('/api/kirim-email', async (req, res) => {
    const { emailTujuan, nilai } = req.body;
    try {
        let pengirim = nodemailer.createTransport({
            service: 'gmail',
            auth: { 
                user: process.env.EMAIL_USER, // Baca dari .env
                pass: process.env.EMAIL_PASS  // Baca dari .env
            }
        });

        // DESAIN EMAIL HTML
        const desainEmail = `
            <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 15px; background-color: #ffffff;">
                <div style="text-align: center; border-bottom: 2px solid #630000; padding-bottom: 10px; margin-bottom: 20px;">
                    <h2 style="color: #630000; margin: 0;">Laporan Hasil Ujian</h2>
                </div>
                <div style="padding: 10px; text-align: center;">
                    <p style="color: #555;">Halo Peserta,</p>
                    <p style="color: #666;">Terima kasih telah menyelesaikan ujian. Berikut adalah hasil Anda:</p>
                    <div style="background: linear-gradient(135deg, #e67e22, #d35400); color: white; padding: 30px; border-radius: 15px; margin: 25px 0;">
                        <span style="font-size: 48px; font-weight: bold; display: block;">${nilai} / 100</span>
                        <span style="font-size: 14px;">Skor Akhir</span>
                    </div>
                    <p style="color: #333; font-weight: bold;">"Teruslah belajar!"</p>
                </div>
                <div style="margin-top: 30px; border-top: 1px solid #eee; text-align: center; color: #aaa; font-size: 12px; padding-top: 20px;">
                    <p>Dikirim otomatis oleh sistem <b>CBT-Genius</b>.</p>
                </div>
            </div>
        `;

        await pengirim.sendMail({
            from: `"CBT-Genius Admin" <${process.env.EMAIL_USER}>`, 
            to: emailTujuan,
            subject: "📄 Laporan Hasil Ujian Anda", 
            html: desainEmail
        });

        res.json({ sukses: true });
    } catch (e) { 
        console.error("Gagal kirim email:", e); 
        res.status(500).json({ sukses: false }); 
    }
});

// --- API KONSULTASI (GROQ AI - LLAMA 3.3) ---
aplikasi.post('/api/tanya-ai', async (req, res) => {
    const { pertanyaan } = req.body;
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "Kamu adalah asisten guru yang ramah dan pintar. Jawablah dalam Bahasa Indonesia yang lengkap dan jelas." },
                { role: "user", content: pertanyaan }
            ],
            model: "llama-3.3-70b-versatile",
        });

        const jawabanAI = chatCompletion.choices[0]?.message?.content || "Maaf, saya tidak mengerti.";
        res.json({ sukses: true, jawaban: jawabanAI });

    } catch (error) {
        console.error("Error Groq:", error); 
        res.status(500).json({ sukses: false, jawaban: "Maaf, server AI sedang sibuk." });
    }
});

// --- SOCKET IO ---
io.on('connection', (socket) => {
    socket.on('pesan_masuk', (p) => {
        let pesan = p.toLowerCase();
        let balasan = "";

        // 1. CEK KATA KUNCI KECURANGAN (Tanya Soal)
        const kataLarangan = ['berapa', 'siapa', 'apa', 'jelaskan', 'sebutkan', 'hitung', 'rumus', 'jawaban'];
        let isCurang = kataLarangan.some(kata => pesan.includes(kata));

        if (isCurang) {
            balasan = "⚠️ Dilarang bertanya materi soal! Fokus kerjakan sendiri.";
        } 
        // 2. CEK KATA KUNCI TEKNIS (Error/Bantuan)
        else if (pesan.includes('error') || pesan.includes('macet') || pesan.includes('lag') || pesan.includes('tidak bisa')) {
            balasan = "Sabar ya. Coba refresh halaman atau panggil pengawas jika masih error.";
        }
        else if (pesan.includes('halo') || pesan.includes('hai')) {
            balasan = "Halo. Gunakan fitur chat ini HANYA jika ada kendala teknis (aplikasi error).";
        }
        else {
            balasan = "Pesan diterima. Fokus pada ujian Anda.";
        }

        socket.emit('pesan_balasan', balasan);
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server berjalan di http://localhost:${PORT}`));