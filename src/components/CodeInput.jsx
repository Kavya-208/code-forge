import { useState, useEffect, useRef } from "react";
import LanguageBadge from "./LanguageBadge";

const PLACEHOLDER = `// Paste your code here...
function greet(name) {
  return \`Hello, \${name}!\`;
}`;

export default function CodeInput({ value, onChange, detectedLanguage, isLoading }) {
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-US";

      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        onChange(value ? value + "\n" + transcript : transcript);
        setIsListening(false);
      };
      recognition.onerror = (e) => {
        setVoiceError("Mic error: " + e.error);
        setIsListening(false);
      };
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleVoice = () => {
    if (!recognitionRef.current) {
      setVoiceError("Speech recognition not supported in this browser.");
      return;
    }
    setVoiceError("");
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleClear = () => {
    onChange("");
    textareaRef.current?.focus();
  };

  return (
    <div className="code-input-wrapper">
      <div className="input-header">
        <label className="section-label">Your Code</label>
        <div className="input-actions">
          {detectedLanguage && <LanguageBadge language={detectedLanguage} />}
          {value && (
            <button className="clear-btn" onClick={handleClear} title="Clear">
              ✕ Clear
            </button>
          )}
        </div>
      </div>

      <div className={`textarea-container ${isListening ? "listening" : ""}`}>
        <textarea
          ref={textareaRef}
          className="code-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={PLACEHOLDER}
          spellCheck={false}
          disabled={isLoading}
        />
        <button
          className={`voice-btn ${isListening ? "active" : ""}`}
          onClick={toggleVoice}
          title={isListening ? "Stop listening" : "Start voice input"}
          disabled={isLoading}
        >
          {isListening ? (
            <>
              <span className="pulse-ring" />
              <span className="mic-icon">🔴</span>
              <span>Listening...</span>
            </>
          ) : (
            <>
              <span className="mic-icon">🎤</span>
              <span>Voice</span>
            </>
          )}
        </button>
      </div>

      {voiceError && <p className="voice-error">{voiceError}</p>}

      <div className="char-count">
        {value.length > 0 && (
          <span>{value.split("\n").length} lines · {value.length} chars</span>
        )}
      </div>
    </div>
  );
}