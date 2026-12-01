export const RunInRyze = ({ prompt, label = "Prompt" }) => {
  const [copied, setCopied] = useState(false);
  const url = "https://reports.get-ryze.ai/";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch (e) {
      const t = document.createElement("textarea");
      t.value = prompt;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 4000);
  };

  return (
    <div className="not-prose my-5 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
      <style>{`
        .ryze-run-btn, .ryze-run-btn:hover { background: #242424; color: #ffffff !important; border: none; }
        .ryze-run-dot { background: #242424; }
        .dark .ryze-run-btn, .dark .ryze-run-btn:hover { background: #f5f5f5; color: #1a1a1a !important; }
        .dark .ryze-run-dot { background: #f5f5f5; }
      `}</style>
      <div className="flex items-center gap-2 px-4 pt-3 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        <span className="ryze-run-dot" style={{ width: 6, height: 6, borderRadius: 9999, display: "inline-block" }} />
        {label}
      </div>
      <p className="px-4 pt-2 pb-4 text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100">{prompt}</p>
      <div className="flex flex-wrap items-center gap-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3">
        <a
          href={url}
          target="_blank"
          rel="noopener"
          onClick={copy}
          className="ryze-run-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold no-underline shadow-sm transition hover:opacity-90"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" /></svg>
          Run in Ryze
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          {copied ? "Copied" : "Copy prompt"}
        </button>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {copied ? "Prompt copied — paste it into the chat on Ryze Home (⌘V / Ctrl+V)." : "Opens Ryze and copies the prompt — paste it into the chat on Home."}
        </span>
      </div>
    </div>
  );
};
