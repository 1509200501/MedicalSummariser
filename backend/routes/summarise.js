const express = require("express");
const router = express.Router();
const { summarizeMedicalReport } = require("../utils/gemini");

router.post("/summarise", async (req, res) => {
  try {
    const { reportText } = req.body;
    if (!reportText) return res.status(400).json({ error: "No text provided" });

    const summary = await summarizeMedicalReport(reportText);
    res.json({ summary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI summarization failed" });
  }
});

module.exports = router;