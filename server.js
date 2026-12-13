import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import cors from "cors";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, configured: Boolean(ai) });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: "NOVA AI is not configured yet. Add GEMINI_API_KEY to your .env file and restart the server."
      });
    }

    const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const messages = incoming
      .filter(m => m && ["user", "model"].includes(m.role) && typeof m.text === "string")
      .slice(-20)
      .map(m => ({
        role: m.role,
        parts: [{ text: m.text.slice(0, 8000) }]
      }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Please send a message first." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: messages,
      config: {
        systemInstruction:
  "You are NOVA, a helpful, honest, friendly AI assistant created for the NOVA AI project. " +
  "Your founder is Sarthak Badole. If anyone asks who your founder is, answer: My founder is Sarthak Badole. " +
  "Answer clearly and accurately. Support Hindi and English; respond in the language the user uses. " +
  "If you are unsure, say so. Do not claim to have performed actions you cannot perform."
      }
    });

    res.json({ reply: response.text || "I couldn't generate a text response. Please try again." });
  } catch (error) {
    console.error("Gemini request failed:", error?.message || error);
    res.status(500).json({
      error: "NOVA couldn't get a response from Gemini. Check your API key, model access, quota, and server logs."
    });
  }
});

app.listen(port, () => {
  console.log(`NOVA AI is running at http://localhost:${port}`);
});
