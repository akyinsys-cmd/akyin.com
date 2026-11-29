import { ImgHTMLAttributes, useEffect, useRef, useState } from 'react';

interface ResilientImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  fallbackTitle?: string;
  imageClassName?: string;
  branded?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imageClassName = '',
  branded: _branded,
  loading = 'lazy',
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  ...rest
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(loading === 'eager');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  useEffect(() => {
    if (loading === 'eager' || isInView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [loading, isInView]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#FFFFFF] border border-[#E8E8ED] p-6 text-center text-[#1D1D1F] ${className}`}
      >
        <p className="text-[11px] font-semibold tracking-wide text-[#6E6E73]">
          AKYIN Ventures
        </p>
        <p className="mt-1.5 font-display text-base font-bold tracking-tight text-[#1D1D1F] max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  const hasFitUtility = /\bobject-(contain|cover|fill|none|scale-down)\b/.test(imageClassName);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-[#FFFFFF] ${className}`}>
      {/* Liquid-Glass Skeleton Shimmer Placeholder */}
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#F5F5F7] via-[#E8E8ED] to-[#F5F5F7] bg-[length:200%_100%] animate-shimmer flex items-center justify-center"
        >
          <span className="text-[11px] font-mono-num font-semibold text-[#6E6E73] tracking-wider uppercase opacity-60">
            Loading 3D Asset...
          </span>
        </div>
      )}

      {isInView && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          referrerPolicy={referrerPolicy}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full ${hasFitUtility ? '' : 'object-cover'} transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${imageClassName}`}
          {...rest}
        />
      )}
    </div>
  );
}
