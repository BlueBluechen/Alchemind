import { CSSProperties } from 'react';

interface GlassPillProps {
  gradientColors: string[];
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export function GlassPill({ gradientColors, size = 'medium', className = '' }: GlassPillProps) {
  const sizeClasses = {
    small: 'w-20 h-20 sm:w-24 sm:h-24',
    medium: 'w-32 h-32 sm:w-40 sm:h-40',
    large: 'w-64 h-64 sm:w-80 sm:h-80'
  };

  // Create mesh gradient style for cloudy effect
  const meshGradientStyle: CSSProperties = {
    background: `
      radial-gradient(ellipse at 20% 30%, ${gradientColors[0]}dd 0%, transparent 50%),
      radial-gradient(ellipse at 70% 40%, ${gradientColors[1]}cc 0%, transparent 50%),
      radial-gradient(ellipse at 40% 70%, ${gradientColors[2] || gradientColors[1]}bb 0%, transparent 50%),
      radial-gradient(ellipse at 80% 80%, ${gradientColors[0]}99 0%, transparent 50%),
      linear-gradient(135deg, ${gradientColors[0]}44, ${gradientColors[1]}55, ${gradientColors[2] || gradientColors[1]}44)
    `,
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Outer glow */}
      <div 
        className="absolute inset-0 rounded-full blur-2xl opacity-40 animate-pulse"
        style={{
          background: `radial-gradient(circle, ${gradientColors[0]}80, transparent)`
        }}
      />

      {/* Main glass sphere */}
      <div 
        className="relative w-full h-full rounded-full overflow-hidden"
        style={{
          boxShadow: `
            0 20px 60px ${gradientColors[0]}40,
            inset -8px -8px 20px rgba(0, 0, 0, 0.15),
            inset 0 0 0 1px rgba(255, 255, 255, 0.1)
          `,
          animation: 'float-pill 4s ease-in-out infinite'
        }}
      >
        {/* Glass shell with transparency */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(255, 255, 255, 0.03) 100%)',
          }}
        />

        {/* Inner cloudy gradient - mesh style */}
        <div 
          className="absolute inset-[8%] rounded-full"
          style={meshGradientStyle}
        >
          {/* Flowing animation overlay */}
          <div 
            className="absolute inset-0 rounded-full opacity-60"
            style={{
              background: `
                radial-gradient(ellipse at 30% 20%, ${gradientColors[1]}55 0%, transparent 40%),
                radial-gradient(ellipse at 80% 60%, ${gradientColors[0]}44 0%, transparent 40%)
              `,
              animation: 'swirl-slow 15s linear infinite'
            }}
          />
        </div>

        {/* Top glossy highlight - characteristic of glass */}
        <div 
          className="absolute top-[12%] left-[18%] w-[40%] h-[40%] rounded-full"
          style={{
            background: 'radial-gradient(ellipse at 30% 30%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.4) 40%, transparent 70%)',
            filter: 'blur(8px)',
            mixBlendMode: 'overlay'
          }}
        />

        {/* Secondary highlight */}
        <div 
          className="absolute top-[35%] right-[18%] w-[25%] h-[25%] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.5), transparent 60%)',
            filter: 'blur(6px)',
            mixBlendMode: 'overlay'
          }}
        />

        {/* Left edge reflection */}
        <div 
          className="absolute left-[5%] top-[20%] bottom-[20%] w-[8%] rounded-full"
          style={{
            background: 'linear-gradient(to right, rgba(255, 255, 255, 0.15), transparent)',
            filter: 'blur(4px)'
          }}
        />

        {/* Bottom internal shadow for depth */}
        <div 
          className="absolute bottom-[8%] left-[15%] right-[15%] h-[35%] rounded-full"
          style={{
            background: 'radial-gradient(ellipse at center top, rgba(0, 0, 0, 0.25), transparent 70%)',
            filter: 'blur(12px)'
          }}
        />

        {/* Edge darkening for sphere effect */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.15) 100%)',
          }}
        />

        {/* Subtle outer rim */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        />
      </div>

      {/* Shadow under sphere */}
      <div 
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[70%] h-4 rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(0, 0, 0, 0.4), transparent)',
          filter: 'blur(8px)'
        }}
      />

      {/* Ambient particles for mystical effect */}
      <div 
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle at 40% 40%, ${gradientColors[1]}11 0%, transparent 30%)`,
          animation: 'pulse-ambient 4s ease-in-out infinite'
        }}
      />
    </div>
  );
}

// Export animation styles that can be used globally
export const pillAnimationStyles = `
  @keyframes float-pill {
    0%, 100% {
      transform: translateY(0) scale(1);
    }
    50% {
      transform: translateY(-12px) scale(1.02);
    }
  }

  @keyframes swirl-slow {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes pulse-ambient {
    0%, 100% {
      opacity: 0.3;
    }
    50% {
      opacity: 0.6;
    }
  }
`;
