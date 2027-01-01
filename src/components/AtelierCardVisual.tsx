import React from 'react';

interface AtelierCardVisualProps {
  compact?: boolean;
}

export const AtelierCardVisual: React.FC<AtelierCardVisualProps> = ({compact = false}) => {
  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#1D191B] text-[#F4EFE8]"
      aria-label="Queen Studio Bespoke Atelier made-to-measure dress illustration"
    >
      {/* Subtle architectural frame lines */}
      <div className="absolute inset-4 border border-[#F4EFE8]/15 pointer-events-none" />
      <div className="absolute inset-6 border border-[#F4EFE8]/10 pointer-events-none" />

      {/* Fine linework couture silhouette */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'w-20 h-20 mb-2' : 'w-28 h-28 mb-4'}
        aria-hidden="true"
      >
        <path
          d="M90 18C98 18 104 24 104 32C104 36 102 39 99 42C108 46 116 54 118 65L108 92C112 104 128 130 142 156C124 162 107 165 90 165C73 165 56 162 38 156C52 130 68 104 72 92L62 65C64 54 72 46 81 42C78 39 76 36 76 32C76 24 82 18 90 18Z"
          stroke="#E5D5C5"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M72 92H108" stroke="#E5D5C5" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M90 46V164" stroke="#E5D5C5" strokeWidth="0.7" opacity="0.45" />
        <path d="M74 62C80 68 100 68 106 62" stroke="#E5D5C5" strokeWidth="0.9" />
        <path d="M56 156C66 132 76 110 81 92" stroke="#E5D5C5" strokeWidth="0.7" opacity="0.55" />
        <path d="M124 156C114 132 104 110 99 92" stroke="#E5D5C5" strokeWidth="0.7" opacity="0.55" />
      </svg>

      {!compact && (
        <div className="text-center px-6 relative z-10">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#D8C7B6] mb-1">
            Private Service
          </p>
          <p className="font-display text-2xl font-medium tracking-wide text-[#F4EFE8]">
            Made to Measure
          </p>
        </div>
      )}
    </div>
  );
};
