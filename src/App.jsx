import { useState } from "react";
import CodeInput from "./components/CodeInput";
import ModeSelector from "./components/ModeSelector";
import OutputPanel from "./components/OutputPanel";
import SpeechPlayer from "./components/SpeechPlayer";
import { analyzeCode } from "./api/analyze";
import "./App.css";

export default function App() {
  const [code, setCode] = useState("");
  const [mode, setMode] = useState("Beginner");
  const [explanation, setExplanation] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [detectedLanguage, setDetectedLanguage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!code.trim()) {
      setError("Please paste some code first.");
      return;
    }
    setError("");
    setIsLoading(true);
    setExplanation("");
    setAudioUrl("");

    try {
      const result = await analyzeCode({ code, mode });
      setExplanation(result.explanation || "");
      setAudioUrl(result.audio_url ? `http://localhost:5000${result.audio_url}` : "");
      setDetectedLanguage(result.language || "");
    } catch (err) {
      setError(err.message || "Something went wrong. Is the backend running?");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setCode("");
    setExplanation("");
    setAudioUrl("");
    setDetectedLanguage("");
    setError("");
  };

  return (
    <div className="app">
      <div className="bg-grid" />

      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">⟨/⟩</span>
          <div>
            <h1>CodeSpeak</h1>
            <p className="tagline">AI that reads your code — out loud</p>
          </div>
        </div>
        {(code || explanation) && (
          <button className="reset-btn" onClick={handleReset}>↺ Reset</button>
        )}
      </header>

      <main className="app-main">
        <section className="left-col">
          <CodeInput
            value={code}
            onChange={setCode}
            detectedLanguage={detectedLanguage}
            isLoading={isLoading}
          />
          <ModeSelector selected={mode} onChange={setMode} />
          <button
            className={`analyze-btn ${isLoading ? "loading" : ""}`}
            onClick={handleAnalyze}
            disabled={isLoading || !code.trim()}
          >
            {isLoading ? (
              <><span className="btn-spinner" />Analyzing...</>
            ) : (
              <>⚡ Analyze &amp; Explain</>
            )}
          </button>
        </section>

        <section className="right-col">
          <OutputPanel
            explanation={explanation}
            isLoading={isLoading}
            error={error}
          />
          {explanation && (
            <SpeechPlayer
              explanation={explanation}
              audioUrl={audioUrl}
            />
          )}
        </section>
      </main>

      <footer className="app-footer">
        Built for Hackathon · AI Code-to-Speech · 2025
      </footer>
    </div>
  );
}
