"use client";

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function CopyCodeBlock({ code, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="ai-code-block">
      <pre>
        <code>{code}</code>
      </pre>
      <button
        type="button"
        className={`ai-copy-btn ${copied ? 'copied' : ''}`}
        style={{ position: 'absolute', top: '12px', right: '12px' }}
        onClick={handleCopy}
        aria-label={label || 'Copy snippet'}
      >
        {copied ? (
          <>
            <Check size={14} />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy size={14} />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
