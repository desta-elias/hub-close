import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ProductImage({
  src,
  alt,
  className = 'w-full h-full object-cover object-center',
  fallbackTitle,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F3F2EF] via-[#EAE8E3] to-[#DFDDD6] flex flex-col items-center justify-center p-6 text-center select-none">
        <Shirt className="w-8 h-8 text-[#7C7A74] stroke-[1.25] mb-3" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs tracking-wide text-[#575652] font-medium max-w-[180px] truncate">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
