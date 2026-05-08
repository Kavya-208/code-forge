import { useState, useEffect, useRef } from "react";

export default function SpeechPlayer({ explanation, audioUrl }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [useTTS, setUseTTS] = useState(false);
  const audioRef = useRef(null);

  // Prefer backend audio if available, else browser TTS
  useEffect(() => {
    setUseTTS(!audioUrl);
    setIsPlaying(false);
    window.speechSynthesis?.cancel();
    if (audioRef.current) audioRef.current.pause();
  }, [explanation, audioUrl]);

  // — Backend MP3 playback —
  const playAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // — Browser TTS fallback —
  const speakTTS = () => {
    if (!explanation && !true) return null;;
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(explanation);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; }
    setIsPlaying(false);
  };

  const handleReplay = () => {
    handleStop();
    setTimeout(() => useTTS ? speakTTS() : playAudio(), 100);
  };

  if (!explanation) return null;

  return (
    <div className="speech-player">
      {audioUrl && !useTTS && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onEnded={() => setIsPlaying(false)}
          onError={() => setUseTTS(true)}
        />
      )}

      <div className="player-label">
        <span>🔊</span>
        <span>{useTTS ? "Browser TTS" : "AI Voice"}</span>
      </div>

      <div className="player-controls">
        <button
          className={`play-btn ${isPlaying ? "playing" : ""}`}
          onClick={useTTS ? speakTTS : playAudio}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? "⏸ Pause" : "▶ Play"}
        </button>

        <button className="control-btn" onClick={handleStop} title="Stop" disabled={!isPlaying}>
          ⏹ Stop
        </button>

        <button className="control-btn" onClick={handleReplay} title="Replay">
          🔄 Replay
        </button>
      </div>

      {useTTS && !audioUrl && (
        <p className="tts-note">Using browser voice • Backend audio not available</p>
      )}
    </div>
  );
}
