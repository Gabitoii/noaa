import React from 'react';

interface DiamondRuleProps {
  className?: string;
  tone?: 'gold' | 'navy';
}

/**
 * Signature horizontal hairline rule with centered diamond ornament,
 * echoing the crest and institutional card of Academia Ateneu da Comunicação.
 */
export const DiamondRule: React.FC<DiamondRuleProps> = ({
  className = '',
  tone = 'gold',
}) => {
  const fill = tone === 'gold' ? '#B88728' : '#051933';
  const lineStyle =
    tone === 'gold'
      ? 'bg-gradient-to-r from-transparent via-[#B88728]/70 to-transparent'
      : 'bg-gradient-to-r from-transparent via-[#051933]/35 to-transparent';

  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 ${lineStyle}`} />
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
        <path d="M5 0.5L9.5 5L5 9.5L0.5 5L5 0.5Z" fill={fill} />
      </svg>
      <span className={`h-px flex-1 ${lineStyle}`} />
    </div>
  );
};

/**
 * Small single-axis acoustic wave motif used sparingly in the dark methodology band.
 */
export const AcousticDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 24"
    fill="none"
    aria-hidden="true"
    className={`w-48 h-5 text-[#D9B566]/65 ${className}`}
  >
    <path
      d="M0 12H72C82 12 86 4 94 4C102 4 106 20 114 20C122 20 126 6 134 6C142 6 146 18 154 18C162 18 166 12 174 12H240"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
  </svg>
);
