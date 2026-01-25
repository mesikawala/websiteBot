require("dotenv").config();
const express = require("express");
const path = require("path");
const { downloadVideo } = require("./downloader/downloader");

const app = express();
app.use(express.json());

app.use("/downloads", express.static(path.join(__dirname, "downloads")));
app.use("/CSS", express.static(path.join(__dirname, "..", "/CSS")));
app.use("/JS", express.static(path.join(__dirname, "..", "/JS")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html"));
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  if (userMessage.startsWith("video ")) {
    const url = userMessage.replace("video", "").trim();

    if (!url.startsWith("http")) {
      return res.json({ reply: "URL-nya ga valid" });
    }

    const result = await downloadVideo(url);

    if (result.success) {
      return res.json({
        reply: `video "${result.title}" berhasil di download! klik link ini untuk mengunduh: <a href="${result.downloadLink}">${result.title}</a>`,
      });
    } else {
      return res.status(500).json({ reply: result.message });
    }
  }

  res.json({ reply: "aku belum ngerti perintah itu :(" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
