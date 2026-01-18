import cauldronImage from 'figma:asset/liandanlupng.png';

interface HomeScreenProps {
  onStartAlchemy: () => void;
  onViewWishTree: () => void;
  onViewPillWall: () => void;
}

export function HomeScreen({ onStartAlchemy, onViewWishTree, onViewPillWall }: HomeScreenProps) {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Mystical background effects */}
      <div className="absolute inset-0">
        {/* Pulsing orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#7c9fd9] rounded-full blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#d4a5d9] rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <div className="pt-6 sm:pt-8 pb-4 sm:pb-6 px-4 sm:px-6 text-center">
          <div className="inline-block px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-md rounded-full border border-white/30 shadow-lg">
            <span 
              className="text-white/90 whitespace-nowrap"
              style={{ 
                fontFamily: "'Ma Shan Zheng', cursive",
                fontSize: 'clamp(1rem, 4vw, 1.5rem)',
                letterSpacing: '0.1em',
                textShadow: '0 2px 8px rgba(0,0,0,0.3)'
              }}
            >
              赛博修仙馆
            </span>
          </div>
        </div>

        {/* Main cauldron area */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6">
          {/* Cauldron container with mystical effects */}
          <div className="relative mb-8 sm:mb-12 w-full max-w-md">
            {/* Outer glow rings */}
            <div className="absolute inset-0 -m-8 sm:-m-12">
              <div className="absolute inset-0 bg-gradient-to-r from-[#7c9fd9]/30 via-[#d4a5d9]/30 to-[#7c9fd9]/30 rounded-full blur-2xl animate-pulse" />
            </div>

            {/* Cauldron image */}
            <div className="relative w-full aspect-square max-w-[320px] mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e8f4ff] to-[#f5e8ff] rounded-full opacity-60 blur-xl" />
              
              <img 
                src={cauldronImage}
                alt="炼丹炉"
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(124, 159, 217, 0.5))',
                  animation: 'float-gentle 4s ease-in-out infinite'
                }}
              />

              {/* Sparkle effects around cauldron */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                    animation: `twinkle ${1 + Math.random() * 2}s ease-in-out infinite`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Main action button at bottom */}
        <div className="pb-12 sm:pb-16 px-4 sm:px-6">
          <div className="max-w-md mx-auto space-y-4">
            {/* Primary button */}
            <button
              onClick={onStartAlchemy}
              className="group relative w-full"
            >
              {/* Outer glow */}
              <div className="absolute inset-0 -m-2 bg-gradient-to-r from-[#7c9fd9]/40 to-[#d4a5d9]/40 rounded-full blur-xl group-hover:from-[#7c9fd9]/60 group-hover:to-[#d4a5d9]/60 transition-all" />
              
              {/* Button */}
              <div className="relative bg-gradient-to-r from-white/25 to-white/15 backdrop-blur-xl rounded-full py-4 sm:py-5 px-8 border border-white/30 shadow-2xl group-hover:border-white/50 transition-all">
                <span 
                  className="text-white text-center block whitespace-nowrap"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1.2rem, 3.5vw, 1.5rem)'
                  }}
                >
                  我想要炼丹
                </span>
              </div>
            </button>

            {/* Secondary navigation */}
            <div className="flex gap-3 justify-center">
              <button
                onClick={onViewWishTree}
                className="flex-1 py-2.5 sm:py-3 text-center text-white/70 hover:text-white/90 transition-colors"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                <span className="text-sm sm:text-base">许愿树</span>
              </button>
              <button
                onClick={onViewPillWall}
                className="flex-1 py-2.5 sm:py-3 text-center text-white/70 hover:text-white/90 transition-colors"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                <span className="text-sm sm:text-base">丹药对比墙</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes float-particle {
          0%, 100% { 
            transform: translateY(0) translateX(0); 
            opacity: 0.2;
          }
          50% { 
            transform: translateY(-20px) translateX(10px); 
            opacity: 0.7;
          }
        }
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}
