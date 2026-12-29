"use client";

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function DirectoryCopyCode({ code, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="g-code-block" style={{ padding: '18px' }}>
      <pre style={{ margin: 0, paddingRight: '96px' }}>
        <code>{code}</code>
      </pre>
      <button
        type="button"
        className={`g-snippet-copy ${copied ? 'copied' : ''}`}
        style={{ position: 'absolute', top: '12px', right: '12px' }}
        onClick={handleCopy}
        aria-label={label || 'Copy command'}
      >
        {copied ? (
          <>
            <Check size={14} />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy size={14} />
            <span>Copy Command</span>
          </>
        )}
      </button>
    </div>
  );
}
