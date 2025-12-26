const { GoogleGenerativeAI } = require("@google/generative-ai");

// TEMPEL KUNCI DARI 'DEFAULT GEMINI PROJECT' DI SINI
const genAI = new GoogleGenerativeAI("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");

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