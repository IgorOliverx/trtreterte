import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sendMessage } from "./chatbot.js";
import { indexDocs } from "./rag.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.post("/chat", async (req, res) => {
  try {
    const { message, history } = req.body ?? {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "campo 'message' obrigatório" });
    }
    const reply = await sendMessage(message, Array.isArray(history) ? history : []);
    res.json({ reply });
  } catch (err) {
    console.error("erro em /chat:", err);
    res.status(500).json({ error: "falha ao processar mensagem" });
  }
});

await indexDocs();

app.listen(PORT, () => {
  console.log(`Nexora chatbot rodando em http://localhost:${PORT}`);
});
