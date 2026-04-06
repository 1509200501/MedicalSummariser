import React, { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("pdf");
  const [language, setLanguage] = useState("english");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError("");
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setSummary("");

    try {
      let response;

      if (mode === "pdf") {
        if (!file) {
          setError("Please select a PDF file!");
          setLoading(false);
          return;
        }
        const formData = new FormData();
        formData.append("report", file);
        formData.append("language", language);
        response = await axios.post(
          "http://localhost:5000/api/upload",
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        setSummary(response.data.summary);
      } else {
        if (!text.trim()) {
          setError("Please enter some text!");
          setLoading(false);
          return;
        }
        response = await axios.post("http://localhost:5000/api/summarise", {
          reportText: text,
          language: language,
        });
        setSummary(response.data.summary);
      }
    } catch (err) {
      setError("Something went wrong. Please try again!");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🏥 Medical Report Summariser</h1>
      <p className="subtitle">
        Upload your medical report and get a simple explanation!
      </p>

      {/* Mode Toggle */}
      <div className="toggle">
        <button
          className={mode === "pdf" ? "active" : ""}
          onClick={() => setMode("pdf")}
        >
          📄 Upload PDF
        </button>
        <button
          className={mode === "text" ? "active" : ""}
          onClick={() => setMode("text")}
        >
          ✏️ Paste Text
        </button>
      </div>

      {/* Language Toggle */}
      <div className="lang-toggle">
        <span>🌐 Language / भाषा:</span>
        <button
          className={language === "english" ? "active" : ""}
          onClick={() => setLanguage("english")}
        >
          🇬🇧 English
        </button>
        <button
          className={language === "hindi" ? "active" : ""}
          onClick={() => setLanguage("hindi")}
        >
          🇮🇳 हिंदी
        </button>
      </div>

      {/* PDF Upload */}
      {mode === "pdf" && (
        <div className="upload-box">
          <input type="file" accept=".pdf" onChange={handleFileChange} />
          {file && <p className="file-name">📎 {file.name}</p>}
        </div>
      )}

      {/* Text Input */}
      {mode === "text" && (
        <textarea
          placeholder="Paste your medical report text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
        />
      )}

      {/* Submit Button */}
      <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "⏳ Analysing..." : "🔍 Analyse Report"}
      </button>

      {/* Error */}
      {error && <p className="error">❌ {error}</p>}

      {/* Summary */}
      {summary && (
        <div className="summary-box">
          <h2>📋 {language === "hindi" ? "रिपोर्ट सारांश" : "Summary"}</h2>
          <ReactMarkdown>{summary}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

export default App;