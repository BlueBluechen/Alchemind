import { Sparkles } from 'lucide-react';
import cauldronImage from 'figma:asset/liandanlupng.png';

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#7c9fd9] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4a5d9] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#c9a461] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Mystical pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 50 Q 30 40, 40 50 T 60 50 Q 70 60, 80 50' stroke='%23ffffff' stroke-width='2' fill='none' opacity='0.5'/%3E%3Cpath d='M50 20 Q 40 30, 50 40 T 50 60 Q 60 70, 50 80' stroke='%23ffffff' stroke-width='2' fill='none' opacity='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 200px',
      }} />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/60 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-6">
        {/* Title section */}
        <div className="text-center mb-8 sm:mb-12 w-full max-w-4xl px-4">
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-6 px-4 sm:px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a461] flex-shrink-0" />
            <span className="text-xs sm:text-sm text-white/80 whitespace-nowrap" style={{ fontFamily: "'ZCOOL XiaoWei', serif" }}>
              心灵修养之所
            </span>
          </div>
          
          <h1 
            className="mb-3 sm:mb-4 text-white whitespace-nowrap"
            style={{ 
              fontFamily: "'Ma Shan Zheng', cursive",
              fontSize: 'clamp(2rem, 8vw, 4rem)',
              lineHeight: '1.2',
              letterSpacing: '0.1em',
              textShadow: '0 0 30px rgba(124, 159, 217, 0.8), 0 0 60px rgba(212, 165, 217, 0.5)'
            }}
          >
            赛博修仙馆
          </h1>
          
          <p className="text-sm sm:text-base text-white/70 max-w-md mx-auto leading-relaxed px-4" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            在这里，倾听内心的声音
            <br />
            将负面情绪炼化为成长的养分
          </p>
        </div>

        {/* Mystical cauldron illustration */}
        <div className="relative mb-12 sm:mb-16 w-full max-w-md px-4">
          <div className="relative w-full aspect-square max-w-[320px] mx-auto flex items-center justify-center">
            {/* Outer mystical glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#7c9fd9]/20 via-[#d4a5d9]/20 to-[#c9a461]/20 rounded-full blur-3xl animate-pulse" />
            
            {/* Pearl decoration circles */}
            <div className="absolute inset-0">
              {[...Array(16)].map((_, i) => {
                const angle = (i * 360) / 16;
                const radius = 150;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;
                return (
                  <div
                    key={i}
                    className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/40 rounded-full"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(${x}px * min(1, 100vw / 640)), calc(${y}px * min(1, 100vw / 640)))`,
                      animation: `glow-pearl ${2}s ease-in-out infinite`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                );
              })}
            </div>

            {/* Cauldron image */}
            <img 
              src={cauldronImage}
              alt="炼丹炉"
              className="relative z-10 w-3/4 h-3/4 object-contain"
              style={{
                filter: 'drop-shadow(0 0 40px rgba(124, 159, 217, 0.6))',
                animation: 'float-gentle 4s ease-in-out infinite',
              }}
            />

            {/* Sparkles around */}
            {[...Array(8)].map((_, i) => (
              <Sparkles
                key={i}
                className="absolute text-[#c9a461]"
                style={{
                  width: 'clamp(16px, 3vw, 24px)',
                  height: 'clamp(16px, 3vw, 24px)',
                  top: `${20 + Math.random() * 60}%`,
                  left: `${20 + Math.random() * 60}%`,
                  animation: `twinkle ${1.5 + Math.random()}s ease-in-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="group relative px-8 sm:px-12 py-3 sm:py-4 bg-gradient-to-r from-[#7c9fd9] via-[#9b7ebd] to-[#d4a5d9] text-white rounded-full shadow-2xl hover:shadow-[0_0_40px_rgba(124,159,217,0.6)] transition-all duration-300 hover:scale-105"
        >
          <span className="relative z-10 flex items-center gap-2 whitespace-nowrap text-sm sm:text-base" style={{ fontFamily: "'Noto Serif SC', serif", fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)' }}>
            开启今日修炼
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
          </span>
          
          {/* Button glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#7c9fd9] to-[#d4a5d9] rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
        </button>

        {/* Footer quote */}
        <p 
          className="mt-12 sm:mt-16 text-white/60 text-xs sm:text-sm italic px-4"
          style={{ 
            fontFamily: "'Noto Serif SC', serif",
            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}
        >
          "心若莲花，一路芬芳"
        </p>
      </div>

      <style>{`
        @keyframes glow-pearl {
          0%, 100% { 
            opacity: 0.4; 
            transform: scale(1);
          }
          50% { 
            opacity: 1; 
            transform: scale(1.3);
          }
        }
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes twinkle {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(0.8) rotate(0deg); 
          }
          50% { 
            opacity: 1; 
            transform: scale(1.2) rotate(180deg); 
          }
        }
      `}</style>
    </div>
  );
}