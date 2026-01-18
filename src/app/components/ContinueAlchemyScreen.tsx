import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import cauldronImage from 'figma:asset/liandanlupng.png';

interface ContinueAlchemyScreenProps {
  talismanKeywords: string[];
  onContinue: () => void;
  onBack: () => void;
}

export function ContinueAlchemyScreen({ talismanKeywords, onContinue, onBack }: ContinueAlchemyScreenProps) {
  const [progress, setProgress] = useState(0);
  const [alchemyStage, setAlchemyStage] = useState(0);

  const stages = [
    '点燃丹火...',
    '炼化情绪...',
    '融入祝福...',
    '凝结成丹...'
  ];

  useEffect(() => {
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2; // 50 steps to reach 100 in ~3 seconds
      });
    }, 60);

    // Stage transitions
    const stageTimeouts = [
      setTimeout(() => setAlchemyStage(1), 750),
      setTimeout(() => setAlchemyStage(2), 1500),
      setTimeout(() => setAlchemyStage(3), 2250),
    ];

    // Auto continue after 3 seconds
    const continueTimeout = setTimeout(() => {
      onContinue();
    }, 3000);

    return () => {
      clearInterval(progressInterval);
      stageTimeouts.forEach(timeout => clearTimeout(timeout));
      clearTimeout(continueTimeout);
    };
  }, [onContinue]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-40 left-20 w-72 h-72 bg-[#7c9fd9] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-[#d4a5d9] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Flame particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${40 + Math.random() * 20}%`,
            bottom: `${10 + Math.random() * 30}%`,
            background: `radial-gradient(circle, ${Math.random() > 0.5 ? '#f4a261' : '#e76f51'}, transparent)`,
            animation: `flame-rise ${1 + Math.random() * 2}s ease-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: 0.8
          }}
        />
      ))}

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
          <div className="w-full max-w-md">
            {/* Cauldron with intense effects */}
            <div className="relative mb-12 sm:mb-16">
              <div className="relative w-full aspect-square max-w-[360px] mx-auto flex items-center justify-center">
                {/* Intense glow during alchemy */}
                <div 
                  className="absolute inset-0 rounded-full blur-3xl transition-all duration-1000"
                  style={{
                    background: `radial-gradient(circle, rgba(244, 162, 97, ${0.3 + progress / 200}), rgba(231, 111, 81, ${0.2 + progress / 300}), transparent)`,
                    transform: `scale(${1 + progress / 200})`
                  }}
                />

                {/* Energy rings */}
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-full border-2"
                    style={{
                      borderColor: `rgba(244, 162, 97, ${0.5 - i * 0.15})`,
                      animation: `energy-ring ${2 + i * 0.5}s ease-out infinite`,
                      animationDelay: `${i * 0.3}s`
                    }}
                  />
                ))}
                
                {/* Cauldron image with pulsing effect */}
                <img 
                  src={cauldronImage}
                  alt="炼丹炉"
                  className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                  style={{
                    filter: `drop-shadow(0 0 ${20 + progress / 5}px rgba(244, 162, 97, ${0.6 + progress / 200})) brightness(${1 + progress / 200})`,
                    animation: 'shake 0.5s ease-in-out infinite'
                  }}
                />

                {/* Talisman with glow */}
                {talismanKeywords.length > 0 && (
                  <div 
                    className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 z-20"
                    style={{
                      animation: 'talisman-glow 2s ease-in-out infinite'
                    }}
                  >
                    <div 
                      className="relative w-20 sm:w-24 h-28 sm:h-32 bg-gradient-to-br from-[#f5e8d0] to-[#e8d4b0] rounded-lg shadow-2xl border-2 transform rotate-6"
                      style={{
                        borderColor: `rgba(201, 164, 97, ${0.5 + progress / 200})`,
                        boxShadow: `0 8px 30px rgba(201, 164, 97, ${0.5 + progress / 100}), inset 0 0 20px rgba(255, 255, 255, 0.1)`
                      }}
                    >
                      <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#c9a461]" />
                      <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#c9a461]" />
                      <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#c9a461]" />
                      <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#c9a461]" />

                      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 space-y-2">
                        {talismanKeywords.slice(0, 2).map((keyword, index) => (
                          <p 
                            key={index}
                            className="text-black/80 text-center leading-tight"
                            style={{ 
                              fontFamily: "'Ma Shan Zheng', cursive",
                              fontSize: 'clamp(1rem, 3vw, 1.3rem)',
                              letterSpacing: '0.15em'
                            }}
                          >
                            {keyword}
                          </p>
                        ))}
                      </div>
                    </div>
                    <div className="absolute top-1/2 -left-2 w-3 h-3 bg-[#c9a461] rounded-full shadow-lg" style={{ transform: 'translateY(-50%)' }} />
                  </div>
                )}

                {/* Swirling energy particles */}
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1.5 h-1.5 bg-white rounded-full"
                    style={{
                      left: '50%',
                      top: '50%',
                      animation: `orbit ${2 + i * 0.2}s linear infinite`,
                      animationDelay: `${i * 0.1}s`,
                      transformOrigin: `${60 + i * 10}px 0`,
                      opacity: 0.7
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Status text */}
            <div className="text-center mb-8">
              <p 
                className="text-white mb-4"
                style={{ 
                  fontFamily: "'Ma Shan Zheng', cursive",
                  fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                  textShadow: '0 0 20px rgba(244, 162, 97, 0.8)'
                }}
              >
                炼丹中
              </p>
              <p 
                className="text-white/80 mb-2"
                style={{ 
                  fontFamily: "'Noto Serif SC', serif",
                  fontSize: 'clamp(1rem, 3vw, 1.2rem)'
                }}
              >
                {stages[alchemyStage]}
              </p>
            </div>

            {/* Progress bar */}
            <div className="relative max-w-sm mx-auto">
              <div className="h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/20">
                <div 
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(to right, #f4a261, #e76f51)',
                    boxShadow: '0 0 20px rgba(244, 162, 97, 0.8)'
                  }}
                />
              </div>
              <p 
                className="text-center mt-2 text-white/60 text-sm"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                {progress}%
              </p>
            </div>
          </div>
        </div>

        {/* Footer quote */}
        <div className="pb-6 sm:pb-8 px-4 text-center">
          <p 
            className="text-white/50 text-xs sm:text-sm italic"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            "耐心等待，丹成之时自有光华"
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes flame-rise {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100px) scale(0.5);
            opacity: 0;
          }
        }
        @keyframes energy-ring {
          0% {
            transform: scale(0.8);
            opacity: 0.6;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(-2px) translateY(-1px); }
          50% { transform: translateX(2px) translateY(1px); }
          75% { transform: translateX(-1px) translateY(2px); }
        }
        @keyframes talisman-glow {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.3); }
        }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(var(--orbit-radius, 80px)) rotate(0deg); }
          to { transform: rotate(360deg) translateX(var(--orbit-radius, 80px)) rotate(-360deg); }
        }
      `}</style>
    </div>
  );
}
