import React, { useState } from 'react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  className?: string;
  aspectClassName?: string;
  imgClassName?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  title,
  subtitle,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  imgClassName = 'object-center',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#EFEFEB] border border-[#E5E5E2] flex flex-col justify-between p-6 ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #D6D6D1 1px, transparent 1px), linear-gradient(to bottom, #D6D6D1 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <span className="relative text-xs font-mono uppercase tracking-wider text-[#57534E]">
          {subtitle || 'Archive Plate'}
        </span>
        <p className="relative font-editorial text-xl font-semibold text-[#18181B] max-w-xs">
          {title}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEFEB] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${imgClassName}`}
      />
    </div>
  );
};
