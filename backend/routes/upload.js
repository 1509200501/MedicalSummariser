const express = require("express");
const router = express.Router();
const multer = require("multer");
const { summarizeMedicalReport } = require("../utils/gemini");

const upload = multer({ storage: multer.memoryStorage() });

async function extractTextFromPDF(buffer) {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  let fullText = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item) => item.str).join(" ");
    fullText += pageText + "\n";
  }

  return fullText;
}

router.post("/upload", upload.single("report"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const language = req.body.language || "english";
    const extractedText = await extractTextFromPDF(req.file.buffer);

    if (!extractedText.trim()) {
      return res.status(400).json({ error: "Could not extract text from PDF" });
    }

    const summary = await summarizeMedicalReport(extractedText, language);

    res.json({
      success: true,
      filename: req.file.originalname,
      summary: summary,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "File processing failed" });
  }
});

module.exports = router;