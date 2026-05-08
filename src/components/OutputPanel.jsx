export default function OutputPanel({ explanation, isLoading, error }) {
  if (isLoading) {
    return (
      <div className="output-panel loading-panel">
        <div className="loading-dots">
          <span /><span /><span />
        </div>
        <p className="loading-text">AI is reading your code...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="output-panel error-panel">
        <span className="error-icon">⚠️</span>
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (!explanation) {
    return (
      <div className="output-panel empty-panel">
        <div className="empty-icon">💬</div>
        <p>Your explanation will appear here.</p>
        <p className="empty-sub">Paste code → Choose level → Click Analyze</p>
      </div>
    );
  }

  return (
    <div className="output-panel filled-panel">
      <div className="output-header">
        <label className="section-label">Explanation</label>
        <button
          className="copy-btn"
          onClick={() => navigator.clipboard.writeText(explanation)}
          title="Copy explanation"
        >
          📋 Copy
        </button>
      </div>
      <div className="explanation-text">
        {explanation.split("\n").map((line, i) => (
          <p key={i}>{line || <br />}</p>
        ))}
      </div>
    </div>
  );
}
