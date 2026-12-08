import React from 'react';

/** Official mark (copy of brand/logo-mark.svg). */
export const Maa42Logo: React.FC<{ className?: string; size?: number | string }> = ({ className = 'w-10 h-10', size }) => (
  <img
    src={`${import.meta.env.BASE_URL}logo.svg`}
    alt="Maa42"
    className={`shrink-0 object-contain ${className}`}
    style={size ? { width: size, height: size } : undefined}
  />
);
