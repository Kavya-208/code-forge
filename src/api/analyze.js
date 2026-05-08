const BASE_URL = "http://localhost:5000";

export async function analyzeCode({ code, mode, language }) {
  const response = await fetch(`${BASE_URL}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, mode, language }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || "Failed to analyze code");
  }

  return response.json();
  // Expected: { explanation: string, language: string, audio_url: string }
}

export async function getAudioUrl(audioPath) {
  return `${BASE_URL}${audioPath}`;
}