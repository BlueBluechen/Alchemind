import { Send, Package } from 'lucide-react';
import { useState } from 'react';
import cauldronImage from 'figma:asset/liandanlupng.png';
import svgPaths from '@/imports/svg-0hnhmttbwj';

interface MainInputScreenProps {
  onSubmitText: (text: string) => void;
  onStartVoiceRecording: () => void;
  onViewLibrary: () => void;
}

export function MainInputScreen({ onSubmitText, onStartVoiceRecording, onViewLibrary }: MainInputScreenProps) {
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (input.trim()) {
      onSubmitText(input);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#3a3a3a] via-[#2a2a2a] to-[#1a1a1a] overflow-hidden">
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
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pb-20">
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

              {/* Text in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <p 
                  className="text-black"
                  style={{ 
                    fontFamily: "'Ma Shan Zheng', cursive",
                    fontSize: 'clamp(2rem, 6vw, 3rem)',
                    textShadow: '0 2px 10px rgba(255,255,255,0.5)'
                  }}
                >
                  炼丹炉
                </p>
              </div>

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

        {/* Input area - floating at bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 pb-6 sm:pb-8">
          <div className="max-w-2xl mx-auto space-y-3 sm:space-y-4">
            {/* Input field */}
            <div className="relative flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-white/25 to-white/15 backdrop-blur-xl rounded-full p-1.5 sm:p-2 shadow-2xl border border-white/30">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="输入你此刻感受"
                className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-transparent outline-none text-white placeholder:text-white/40 text-sm sm:text-base"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              />
              
              {/* Mic button */}
              <button
                onClick={onStartVoiceRecording}
                className="p-2 sm:p-3 rounded-full bg-white/20 text-white hover:bg-white/30 transition-all"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 48 56">
                  <g filter="url(#filter0_d_mic_main)">
                    <path 
                      d={svgPaths.p241bdd80} 
                      stroke="currentColor"
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth="4" 
                    />
                  </g>
                  <defs>
                    <filter id="filter0_d_mic_main" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="56" width="56" x="-4" y="0">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="4" />
                      <feGaussianBlur stdDeviation="2" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_mic_main" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_mic_main" mode="normal" result="shape" />
                    </filter>
                  </defs>
                </svg>
              </button>
              
              {/* Send button */}
              <button
                onClick={handleSubmit}
                disabled={!input.trim()}
                className="p-2 sm:p-3 rounded-full bg-gradient-to-r from-[#7c9fd9] to-[#9b7ebd] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-xl transition-all hover:scale-105 disabled:hover:scale-100"
              >
                <Send className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Library link */}
            <button
              onClick={onViewLibrary}
              className="w-full py-2 sm:py-3 text-center text-[#dfc85f] hover:text-[#e8d070] transition-colors"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              <span className="flex items-center justify-center gap-2 text-sm sm:text-base whitespace-nowrap">
                <Package className="w-4 h-4 sm:w-5 sm:h-5" />
                我的炼丹记录
              </span>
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
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}