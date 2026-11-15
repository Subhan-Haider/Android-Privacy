import React, { useState } from 'react';
import { Link2, Check } from 'lucide-react';

interface CopyLinkButtonProps {
  hash?: string;
  label?: string;
  title?: string;
  className?: string;
}

export const CopyLinkButton: React.FC<CopyLinkButtonProps> = ({
  hash,
  label,
  title = 'Copy direct link to this section',
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    const url = hash
      ? `${window.location.origin}${window.location.pathname}#${hash}`
      : window.location.href.split('#')[0];

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      title={title}
      aria-label={title}
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-emerald-700 bg-white hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-200 rounded-md px-2 py-1 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 no-print ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-600 animate-in zoom-in-50" />
          <span className="text-emerald-700 font-semibold">{label ? 'Copied' : 'Copied link'}</span>
        </>
      ) : (
        <>
          <Link2 className="w-3.5 h-3.5" />
          <span>{label || 'Copy link'}</span>
        </>
      )}
    </button>
  );
};
