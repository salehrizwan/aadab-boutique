import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  light?: boolean;
  align?: 'left' | 'center';
}

export default function Logo({ className = '', size = 'md', light = false, align = 'center' }: LogoProps) {
  // Sizing mapping for standard typography
  const sizeClasses = {
    sm: {
      title: 'text-base tracking-[0.3em]',
      sub: 'text-[7px] tracking-[0.15em] mt-0.5'
    },
    md: {
      title: 'text-lg md:text-xl tracking-[0.35em]',
      sub: 'text-[8px] tracking-[0.2em] mt-1'
    },
    lg: {
      title: 'text-2xl md:text-3xl tracking-[0.4em]',
      sub: 'text-[9px] md:text-[10px] tracking-[0.25em] mt-1.5'
    },
    xl: {
      title: 'text-4xl md:text-5xl tracking-[0.45em]',
      sub: 'text-[10px] md:text-xs tracking-[0.3em] mt-2'
    }
  };

  const textColor = light ? 'text-white' : 'text-stone-900';
  const subtextColor = light ? 'text-stone-300' : 'text-stone-500';

  const config = sizeClasses[size];
  const alignClasses = align === 'left' ? 'items-start text-left' : 'items-center justify-center text-center';

  return (
    <div className={`flex flex-col select-none ${alignClasses} ${className}`}>
      <span className={`font-serif uppercase font-bold leading-none transition-all duration-300 ${textColor} ${config.title}`}>
        AADAB
      </span>
      <span className={`uppercase font-sans font-semibold transition-all duration-300 ${subtextColor} ${config.sub}`}>
        ready to wear
      </span>
    </div>
  );
}
