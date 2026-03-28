import { useState } from "react";

export default function CodeSnippet({ code, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mb-4">
      {label && (
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
          {label}
        </p>
      )}
      <div className="relative bg-slate-900 rounded-xl overflow-hidden">
        <pre className="p-4 text-xs text-slate-200 leading-relaxed overflow-x-auto font-mono">
          {code}
        </pre>
        <button
          onClick={handleCopy}
          className={`absolute top-2 right-2 text-xs px-2 py-1 rounded-md border transition-colors ${
            copied
              ? "bg-emerald-600 border-emerald-500 text-white"
              : "bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600"
          }`}
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
