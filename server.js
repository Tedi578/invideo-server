// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 👇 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
const client = new OpenAI({
  apiKey: "DEIN_OPENAI_KEY_HIER_EINFÜGEN"
});

// API-Route für die Video-Generierung
app.post("/generate-video", async (req, res) => {
  try {
    const { text, duration, platform, allowInvent, language } = req.body;

    // 👉 HIER rufst du die echte OpenAI-Video-API auf.
    // Das ist ein BEISPIEL-Ablauf – genaue Parameter bitte aus deinem OpenAI-Dashboard nehmen.

    // Beispiel: Prompt für die KI
    const prompt = `
Erstelle ein Video basierend auf folgendem Text:

"${text}"

Einstellungen:
- Dauer: ${duration} Minuten
- Plattform: ${platform}
- Sprache: ${language}
- KI darf erfinden: ${allowInvent ? "Ja" : "Nein"}
`;

    // ⚠️ Platzhalter-Aufruf – hier musst du später den echten Video-Endpunkt von OpenAI einsetzen
    // Schau in der OpenAI-Doku nach dem aktuellen Video-Endpoint und ersetze diesen Block.
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: `Stelle dir vor, du generierst ein Video. Gib mir eine Beispiel-Video-URL zurück.`,
    });

    // ⚠️ Ebenfalls Platzhalter – hier holen wir uns "irgendeine" URL aus der Response.
    // Passe das an das echte Format der Video-API an.
    const videoUrl =
      response.output?.[0]?.content?.[0]?.url ||
      "https://www.w3schools.com/html/mov_bbb.mp4";

    res.json({ videoUrl });
  } catch (error) {
    console.error("Fehler bei /generate-video:", error);
    res.status(500).json({ error: "Fehler bei der Video-Generierung" });
  }
});

// Statische Dateien aus /public ausliefern
app.use(express.static("public"));

// Server starten
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
