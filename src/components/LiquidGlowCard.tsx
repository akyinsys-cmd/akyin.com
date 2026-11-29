import React, { useRef, useState } from 'react';

interface LiquidGlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function LiquidGlowCard({ children, className = '', ...props }: LiquidGlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden transition-all duration-300 ${className}`}
      {...props}
    >
      {/* Liquid-glow radial gradient mouse tracking follower overlay */}
      {isHovered && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(320px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 29, 31, 0.06), rgba(255, 255, 255, 0.25) 50%, transparent 80%)`,
          }}
        />
      )}
      <div className="relative z-20 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}
