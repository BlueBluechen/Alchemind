import { ArrowLeft } from 'lucide-react';
import wishTreeImage from 'figma:asset/98596f491e4996dd2aa6eaafa7ff599398790821.png';

interface WishTreeScreenProps {
  onCreateTalisman: () => void;
  onBack: () => void;
}

export function WishTreeScreen({ onCreateTalisman, onBack }: WishTreeScreenProps) {
  // Empty talisman positions on the tree
  const talismans = [
    { top: '25%', left: '15%', delay: 0, rotation: -5 },
    { top: '20%', left: '45%', delay: 0.2, rotation: 3 },
    { top: '30%', left: '70%', delay: 0.4, rotation: -8 },
    { top: '45%', left: '25%', delay: 0.6, rotation: 5 },
    { top: '50%', left: '60%', delay: 0.8, rotation: -3 },
    { top: '65%', left: '35%', delay: 1, rotation: 7 },
    { top: '60%', left: '68%', delay: 1.2, rotation: -6 },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-40 left-20 w-72 h-72 bg-[#7c9fd9] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-[#d4a5d9] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="pt-6 sm:pt-8 pb-4 sm:pb-6 px-4 sm:px-6">
          <button
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span style={{ fontFamily: "'Noto Serif SC', serif" }}>返回</span>
          </button>
          
          <div className="text-center">
            <div className="inline-block px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-md rounded-full border border-white/30">
              <span 
                className="text-white/90 whitespace-nowrap"
                style={{ 
                  fontFamily: "'Ma Shan Zheng', cursive", 
                  fontSize: 'clamp(1rem, 4vw, 1.5rem)',
                  letterSpacing: '0.1em' 
                }}
              >
                赛博修仙馆
              </span>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 px-4 sm:px-6 pb-8 flex flex-col items-center justify-center">
          <div className="w-full max-w-2xl">
            <h2 
              className="text-center mb-6 sm:mb-8 text-white whitespace-nowrap"
              style={{ 
                fontFamily: "'Ma Shan Zheng', cursive", 
                fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                textShadow: '0 0 20px rgba(124, 159, 217, 0.5)' 
              }}
            >
              我的许愿树
            </h2>

            {/* Tree visualization */}
            <div className="relative h-[500px] sm:h-[600px] mb-8">
              {/* Tree image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src={wishTreeImage}
                  alt="许愿树"
                  className="h-full w-auto object-contain"
                  style={{
                    filter: 'drop-shadow(0 0 30px rgba(124, 159, 217, 0.4))'
                  }}
                />
              </div>

              {/* Empty talisman papers on the tree */}
              {talismans.map((talisman, index) => (
                <div
                  key={index}
                  className="absolute cursor-pointer group"
                  style={{
                    top: talisman.top,
                    left: talisman.left,
                    animation: `float-wish ${3 + index * 0.2}s ease-in-out infinite`,
                    animationDelay: `${talisman.delay}s`,
                    transform: `rotate(${talisman.rotation}deg)`,
                  }}
                  onClick={onCreateTalisman}
                >
                  {/* Empty talisman paper */}
                  <div 
                    className="relative w-16 h-20 sm:w-20 sm:h-24 bg-gradient-to-br from-[#f5e8d0]/90 to-[#e8d4b0]/90 rounded-sm shadow-lg border border-[#c9a461]/30 group-hover:scale-110 transition-transform"
                    style={{
                      boxShadow: '0 4px 15px rgba(201, 164, 97, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    {/* Decorative top hole */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#c9a461]/50 rounded-full" />
                    
                    {/* Subtle paper texture lines */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center gap-1 px-2">
                      <div className="w-full h-px bg-[#c9a461]/10" />
                      <div className="w-full h-px bg-[#c9a461]/10" />
                      <div className="w-full h-px bg-[#c9a461]/10" />
                    </div>

                    {/* Glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#c9a461]/0 to-[#dfc85f]/0 group-hover:from-[#c9a461]/20 group-hover:to-[#dfc85f]/20 transition-all rounded-sm" />
                  </div>

                  {/* Hanging string */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-4 bg-[#c9a461]/40" />
                </div>
              ))}
            </div>

            {/* Click talisman button */}
            <button
              onClick={onCreateTalisman}
              className="group relative w-full max-w-md mx-auto block"
            >
              {/* Outer glow */}
              <div className="absolute inset-0 -m-2 bg-gradient-to-r from-[#c9a461]/40 to-[#dfc85f]/40 rounded-full blur-xl group-hover:from-[#c9a461]/60 group-hover:to-[#dfc85f]/60 transition-all" />
              
              {/* Button */}
              <div className="relative bg-gradient-to-r from-[#c9a461]/30 to-[#dfc85f]/30 backdrop-blur-xl rounded-full py-3 sm:py-4 px-8 border border-[#dfc85f]/50 shadow-2xl group-hover:border-[#dfc85f]/70 transition-all">
                <span 
                  className="text-white text-center block"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1rem, 3vw, 1.3rem)'
                  }}
                >
                  点击纸符
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Footer quote */}
        <div className="pb-6 sm:pb-8 px-4 text-center">
          <p 
            className="text-white/50 text-xs sm:text-sm italic"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            "每一个愿望，都是心灵成长的种子"
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes float-wish {
          0%, 100% { 
            transform: translateY(0) rotate(var(--rotation, 0deg)); 
          }
          50% { 
            transform: translateY(-10px) rotate(var(--rotation, 0deg)); 
          }
        }
      `}</style>
    </div>
  );
}