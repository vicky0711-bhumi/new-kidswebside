import React, { useState } from 'react';
import { Tag, X, Check, HeartHandshake } from 'lucide-react';

interface PromoBarProps {
  onApplyCode?: (code: string) => void;
}

export const PromoBar: React.FC<PromoBarProps> = ({ onApplyCode }) => {
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  if (dismissed) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText('RIVAKIDS');
    setCopied(true);
    if (onApplyCode) {
      onApplyCode('RIVAKIDS');
    }
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 border-b border-stone-800 transition-all duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center overflow-hidden">
          <Tag className="w-3.5 h-3.5 text-orange-400 shrink-0" />
          <span className="truncate">
            Happy Childhood Offer: Take <strong className="text-white font-semibold">20% OFF</strong> all kids & baby wear with code{' '}
            <button
              onClick={handleCopyCode}
              title="Click to copy and apply code"
              className="inline-flex items-center gap-1 font-mono font-bold text-orange-400 underline underline-offset-2 hover:text-orange-300 ml-1 cursor-pointer focus:outline-none"
            >
              RIVAKIDS
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : null}
            </button>
            {' '}· 100% GOTS Organic Cotton · Free delivery over $50
          </span>
        </div>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss banner"
          className="text-stone-400 hover:text-stone-200 p-0.5 rounded transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
