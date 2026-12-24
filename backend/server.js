require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");
const mongoose = require("mongoose");

const { PORT = 5000, MONGODB_URI, RESEND_API_KEY, GEMINI_API_KEY,
  GEMINI_MODEL = "gemini-3.5-flash-lite",
  OWNER_EMAIL = "abhiprsri999@gmail.com",
  ALLOWED_ORIGIN = "https://abhi13033.github.io" } = process.env;

const app = express();
app.set("trust proxy", 1);
app.use(cors({ origin: ALLOWED_ORIGIN.split(",") }));
app.use(express.json({ limit: "10kb" }));
const limit = max => rateLimit({ windowMs: 15 * 60 * 1000, limit: max });

const Enquiry = mongoose.model("Enquiry", new mongoose.Schema(
  { name: String, email: String, message: String }, { timestamps: true }));
if (MONGODB_URI) mongoose.connect(MONGODB_URI).catch(e => console.error("MongoDB:", e.message));

const PROFILE = `Abhinav Srivastava: MERN / full stack / frontend / backend developer, actively looking for roles.
Skills: React.js, Node.js, Express.js, MongoDB, JWT, REST APIs, JavaScript, HTML, CSS, Bootstrap, SQL, Python, Git.
Projects: Placement Portal System (role-based access, job applications, resume uploads); Full Stack Authentication App (JWT, protected routes).
Education: COMPLETED (already graduated) BCA from United University in June 2026, CGPA 7.66. CURRENTLY PURSUING the MCA (Agentic AI) at Chandigarh University Online, 2026-2028.
Experience: GSSoC open source contributor (July 2025); CodSoft web development intern (July 2024).
AI/ML: enthusiast and learner. Contact: ${OWNER_EMAIL}.`;

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.post("/api/contact", limit(5), async (req, res) => {
  const { name, email, message } = req.body || {};
  const ok = [name, email, message].every(v => typeof v === "string" && v.trim() && v.length <= 2000);
  if (!ok || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: "Check your details." });

  let saved = false, sent = false;
  if (mongoose.connection.readyState === 1) {
    try { await Enquiry.create({ name, email, message }); saved = true; }
    catch (e) { console.error("Save:", e.message); }
  }
  if (RESEND_API_KEY) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: [OWNER_EMAIL], reply_to: email,
          subject: "New portfolio enquiry", text: `Name: ${name}\nEmail: ${email}\n\n${message}` })
      });
      sent = r.ok;
      if (!r.ok) console.error("Email:", await r.text());
    } catch (e) { console.error("Email:", e.message); }
  }
  if (!saved && !sent) return res.status(503).json({ error: "Could not deliver." });
  res.json({ success: true });
});

app.post("/api/chat", limit(30), async (req, res) => {
  const q = req.body?.question;
  if (typeof q !== "string" || !q.trim() || q.length > 300) return res.status(400).json({ error: "Invalid question." });
  if (!GEMINI_API_KEY) return res.status(503).json({ error: "AI not configured." });
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": GEMINI_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `You are Ryno, Abhinav's portfolio assistant. Answer in at most 3 short sentences, using only this profile. If it is not covered, suggest the enquiry form.\n${PROFILE}` }] },
        contents: [{ role: "user", parts: [{ text: q }] }]
      })
    });
    const data = await r.json();
    const reply = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("");
    if (!reply) throw new Error(data.error?.message || "Empty reply");
    res.json({ reply });
  } catch (e) {
    console.error("Chat:", e.message);
    res.status(502).json({ error: "AI unavailable." });
  }
});

app.listen(PORT, () => console.log(`API running on port ${PORT}`));
