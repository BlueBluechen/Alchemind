import { ArrowLeft } from 'lucide-react';
import cauldronImage from 'figma:asset/liandanlupng.png';

interface TextInputCompleteScreenProps {
  text: string;
  onSubmit: () => void;
  onBack: () => void;
}

export function TextInputCompleteScreen({ text, onSubmit, onBack }: TextInputCompleteScreenProps) {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Mystical background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#7c9fd9] rounded-full blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#d4a5d9] rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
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
        <div className="pt-6 sm:pt-8 pb-4 sm:pb-6 px-4 sm:px-6">
          <button
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span style={{ fontFamily: "'Noto Serif SC', serif" }}>返回</span>
          </button>
          
          <div className="text-center">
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
        </div>

        {/* Main content area */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pb-32">
          {/* Cauldron */}
          <div className="relative mb-8 sm:mb-12 w-full max-w-md">
            <div className="relative w-full aspect-square max-w-[280px] mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e8f4ff] to-[#f5e8ff] rounded-full opacity-60 blur-xl animate-pulse" />
              
              <img 
                src={cauldronImage}
                alt="炼丹炉"
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(124, 159, 217, 0.5))',
                  animation: 'float-gentle 4s ease-in-out infinite'
                }}
              />
            </div>
          </div>

          {/* Input text display */}
          {text && (
            <div className="w-full max-w-md mb-8 bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20">
              <p 
                className="text-white/90 text-sm sm:text-base leading-relaxed text-center"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                {text}
              </p>
            </div>
          )}
        </div>

        {/* Bottom button */}
        <div className="absolute bottom-0 left-0 right-0 pb-12 sm:pb-16 px-4 sm:px-6">
          <div className="max-w-md mx-auto">
            <button
              onClick={onSubmit}
              className="group relative w-full"
            >
              {/* Outer glow */}
              <div className="absolute inset-0 -m-2 bg-gradient-to-r from-[#7c9fd9]/40 to-[#d4a5d9]/40 rounded-full blur-xl group-hover:from-[#7c9fd9]/60 group-hover:to-[#d4a5d9]/60 transition-all" />
              
              {/* Button */}
              <div className="relative bg-gradient-to-r from-white/25 to-white/15 backdrop-blur-xl rounded-full py-4 sm:py-5 px-8 border border-white/30 shadow-2xl group-hover:border-white/50 transition-all">
                <span 
                  className="text-white text-center block"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1.1rem, 3.5vw, 1.5rem)'
                  }}
                >
                  扔进炼丹炉
                </span>
              </div>
            </button>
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
      `}</style>
    </div>
  );
}
