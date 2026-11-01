import React, { useState } from 'react';
import { X } from 'lucide-react';

export const DemoNoticeBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside
      aria-label="Demo notice"
      className="bg-forest-950 text-sand-300 border-b border-white/10 text-xs py-2 px-4 select-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <p className="text-[11px] sm:text-xs text-sand-300/90 font-normal">
          <span className="font-semibold text-gold-400 mr-2">Client Presentation Demo</span>
          <span>Interactive prototype developed with verified Kaalmegha Resort data & photography.</span>
        </p>

        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss demo notice"
          className="text-sand-400 hover:text-white transition p-0.5 rounded"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
