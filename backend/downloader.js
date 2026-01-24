const ytdlp = require("yt-dlp-exec");
const fs = require("fs");
const path = require("path");
const os = require("os");

async function downloadVideo(url) {
  const appDownloadDir = path.join(
    os.homedir(),
    "Downloads",
    "RezeAI_Downloads",
  );
  if (!fs.existsSync(appDownloadDir)) {
    fs.mkdirSync(appDownloadDir, { recursive: true });
  }

  try {
    const info = await ytdlp(url, {
      dumpSingleJson: true,
      noWarnings: true,
      noCallHome: true,
      preferFreeFormats: true,
    });

    const videoTitle = info.title.replace(/[^\w\s-]/g, "").trim();
    const outputTemplate = path.join(appDownloadDir, `${videoTitle}.%(ext)s`);

    await ytdlp(url, {
      output: outputTemplate,
      format: "mp4",
    });

    const fileName = `${videoTitle}.mp4`;
    const downloadLink = `/downloads/${fileName}`;

    return {
      success: true,
      title: info.title,
      downloadLink: downloadLink,
    };
  } catch (error) {
    console.error("Error during download process:", error);

    return {
      success: false,
      message:
        "Gagal mengunduh video, Pastikan URL valid dan video tidak bersifat pribadi.",
      error: error.message,
    };
  }
}

module.exports = {
  downloadVideo,
};
