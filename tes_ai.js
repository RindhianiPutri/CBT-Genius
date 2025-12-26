const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

// Ambil API Key dari environment variable
const genAI = new GoogleGenerativeAI(process.env.GROQ_API_KEY);

async function cekKoneksi() {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  console.log("⏳ Sedang mencoba menghubungi Google...");

  try {
    const result = await model.generateContent("Halo, apa kabar?");
    console.log("✅ SUKSES! Balasan Google:", result.response.text());
  } catch (error) {
    console.log("❌ ERROR:", error.message);
  }
}

cekKoneksi();
