const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

app.use("/CSS", express.static(path.join(__dirname, "..", "/CSS")));
app.use("/JS", express.static(path.join(__dirname, "..", "/JS")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html"));
});

app.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  const botResponse = `aku dapet pesan kamu: ${userMessage}`;
  res.json({ reply: botResponse });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
