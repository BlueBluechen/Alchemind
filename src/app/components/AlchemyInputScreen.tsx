import { Mic, Send, Package } from 'lucide-react';
import { useState } from 'react';
import svgPaths from '@/imports/svg-bwfslvjmt5';
import cauldronImage from 'figma:asset/liandanlupng.png';

interface AlchemyInputScreenProps {
  onSubmit: (text: string) => void;
  onViewLibrary: () => void;
  onStartVoiceRecording: () => void;
}

export function AlchemyInputScreen({ onSubmit, onViewLibrary, onStartVoiceRecording }: AlchemyInputScreenProps) {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleSubmit = () => {
    if (input.trim()) {
      onSubmit(input);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#2a2745] via-[#3d3560] to-[#4a4370] overflow-hidden">
      {/* Mystical background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#7c9fd9] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#d4a5d9] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-[#9b7ebd] rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Decorative clouds pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 50 Q 30 40, 40 50 T 60 50 Q 70 60, 80 50' stroke='%23ffffff' stroke-width='2' fill='none' opacity='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 200px',
      }} />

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
        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pb-20 sm:pb-20">
          {/* Cauldron container with mystical effects */}
          <div className="relative mb-8 sm:mb-12 w-full max-w-md">
            {/* Outer glow rings */}
            <div className="absolute inset-0 -m-8 sm:-m-12">
              <div className="absolute inset-0 bg-gradient-to-r from-[#7c9fd9]/30 via-[#d4a5d9]/30 to-[#7c9fd9]/30 rounded-full blur-2xl animate-pulse" />
            </div>
            
            {/* Pearl strings decoration */}
            <div className="absolute -top-6 sm:-top-8 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-2">
              {[...Array(9)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/60 rounded-full shadow-lg"
                  style={{
                    animation: `float ${2 + i * 0.2}s ease-in-out infinite`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>

            {/* Cauldron image */}
            <div className="relative w-full aspect-square max-w-[320px] mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e8f4ff] to-[#f5e8ff] rounded-full opacity-80 blur-xl" />
              
              <img 
                src={cauldronImage}
                alt="炼丹炉"
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(124, 159, 217, 0.5))'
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

            {/* Bottom pearl strings */}
            <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-2">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/50 rounded-full shadow-lg"
                  style={{
                    animation: `float ${2 + i * 0.2}s ease-in-out infinite`,
                    animationDelay: `${i * 0.15}s`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Mystical text */}
          <p 
            className="text-white/70 text-center mb-6 sm:mb-8 px-6 sm:px-8 text-sm sm:text-base"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            倾诉你的心境，让炼丹炉将情绪化为成长之丹
          </p>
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
                placeholder="输入你此刻感受..."
                className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-transparent outline-none text-white placeholder:text-white/50 text-sm sm:text-base"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              />
              
              {/* Mic button */}
              <button
                onClick={onStartVoiceRecording}
                className={`p-2 sm:p-3 rounded-full transition-all duration-300 ${
                  isRecording 
                    ? 'bg-gradient-to-r from-[#d4a5d9] to-[#c9a461] text-white scale-110 shadow-lg' 
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                <div className="relative">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 48 56">
                    <g filter="url(#filter0_d_mic)">
                      <path 
                        d={svgPaths.p241bdd80} 
                        stroke="currentColor"
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="4" 
                      />
                    </g>
                    <defs>
                      <filter id="filter0_d_mic" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="56" width="56" x="-4" y="0">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                        <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_mic" />
                        <feBlend in="SourceGraphic" in2="effect1_dropShadow_mic" mode="normal" result="shape" />
                      </filter>
                    </defs>
                  </svg>
                  {isRecording && (
                    <div className="absolute inset-0 bg-white/30 rounded-full animate-ping" />
                  )}
                </div>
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
                我的丹药库
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}