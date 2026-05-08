const LANGUAGE_COLORS = {
  python: { bg: "#3572A5", label: "Python", icon: "🐍" },
  javascript: { bg: "#f1e05a", label: "JavaScript", icon: "⚡", dark: true },
  typescript: { bg: "#2b7489", label: "TypeScript", icon: "🔷" },
  java: { bg: "#b07219", label: "Java", icon: "☕" },
  cpp: { bg: "#f34b7d", label: "C++", icon: "⚙️" },
  c: { bg: "#555555", label: "C", icon: "🔧" },
  rust: { bg: "#dea584", label: "Rust", icon: "🦀", dark: true },
  go: { bg: "#00ADD8", label: "Go", icon: "🐹" },
  ruby: { bg: "#701516", label: "Ruby", icon: "💎" },
  php: { bg: "#4F5D95", label: "PHP", icon: "🐘" },
  unknown: { bg: "#444", label: "Unknown", icon: "❓" },
};

export default function LanguageBadge({ language }) {
  const lang = LANGUAGE_COLORS[language?.toLowerCase()] || LANGUAGE_COLORS.unknown;

  return (
    <span
      style={{
        backgroundColor: lang.bg,
        color: lang.dark ? "#111" : "#fff",
        padding: "3px 10px",
        borderRadius: "20px",
        fontSize: "0.75rem",
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 700,
        letterSpacing: "0.05em",
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
      }}
    >
      <span>{lang.icon}</span>
      <span>{lang.label}</span>
    </span>
  );
}
