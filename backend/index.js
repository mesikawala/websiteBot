require("dotenv").config();
const express = require("express");
const path = require("path");
const getAIReplay = require("./AI/GEMINI");

const app = express();

app.use(express.json());

app.use("/CSS", express.static(path.join(__dirname, "..", "/CSS")));
app.use("/JS", express.static(path.join(__dirname, "..", "/JS")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html"));
});

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;
    const reply = await getAIReplay(userMessage);

    res.json({ reply: reply });
  } catch (error) {
    console.error("Error di server::", error.message);
    res.status(500).json({ reply: "Maaf, server sedang bermasalah." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
