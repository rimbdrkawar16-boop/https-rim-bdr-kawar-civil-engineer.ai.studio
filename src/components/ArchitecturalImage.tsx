import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  titleFallback?: string;
  className?: string;
  cropBorder?: boolean;
  priority?: boolean;
  objectPosition?: string;
}

export const ArchitecturalImage: React.FC<ArchitecturalImageProps> = ({
  src,
  alt,
  titleFallback,
  className = '',
  cropBorder = false,
  priority = false,
  objectPosition = 'object-center',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-3 bg-[#EFEFEE] text-[#555555] dark:bg-[#141414] dark:text-[#A3A3A3] p-6 text-center ${className}`}
      >
        <Compass className="w-7 h-7 opacity-60" strokeWidth={1.2} />
        <span className="font-serif text-lg tracking-wide text-[#1A1A1A] dark:text-[#EAEAEA]">
          {titleFallback || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${objectPosition} grayscale transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        cropBorder ? 'scale-[1.07] group-hover:scale-[1.12]' : 'group-hover:scale-[1.04]'
      } ${className}`}
    />
  );
};
