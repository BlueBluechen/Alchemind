import { Mic, MicOff, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import svgPaths from '@/imports/svg-5yk38i6q2w';
import cauldronImage from 'figma:asset/liandanlupng.png';

interface VoiceRecordingScreenProps {
  onComplete: (transcript: string) => void;
  onCancel: () => void;
}

export function VoiceRecordingScreen({ onComplete, onCancel }: VoiceRecordingScreenProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
        // Simulate audio level fluctuation
        setAudioLevel(Math.random() * 100);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setDuration(0);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    // Simulate completing recording
    setTimeout(() => {
      onComplete('我今天感到很焦虑和不安...');
    }, 500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0d0a1a] via-[#1a1530] to-[#2a2745] overflow-hidden">
      {/* Mystical background effects */}
      <div className="absolute inset-0">
        {/* Pulsing orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#7c9fd9] rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#d4a5d9] rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating particles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.5 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Close button */}
      <button
        onClick={onCancel}
        className="absolute top-6 right-6 z-20 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all"
      >
        <X className="w-6 h-6 text-white" />
      </button>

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
          {/* Cauldron with sound waves */}
          <div className="relative mb-6 sm:mb-8 w-full max-w-md">
            {/* Outer sound wave rings when recording */}
            {isRecording && (
              <>
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute inset-0 -m-12 sm:-m-16 border-2 border-[#7c9fd9] rounded-full"
                    style={{
                      animation: `sound-wave ${2 + i * 0.5}s ease-out infinite`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                ))}
              </>
            )}

            {/* Pearl decoration circle */}
            <div className="absolute inset-0 -m-6 sm:-m-8">
              {[...Array(20)].map((_, i) => {
                const angle = (i * 360) / 20;
                const radius = window.innerWidth < 640 ? 140 : 180;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;
                return (
                  <div
                    key={i}
                    className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/50 rounded-full"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(${x}px, ${y}px)`,
                      animation: isRecording 
                        ? `glow-intense ${1}s ease-in-out infinite`
                        : `glow-pearl ${2}s ease-in-out infinite`,
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                );
              })}
            </div>

            {/* Cauldron container */}
            <div className="relative w-full aspect-square max-w-[320px] mx-auto flex items-center justify-center">
              {/* Inner glow effect */}
              <div 
                className="absolute inset-0 rounded-full blur-3xl transition-all duration-300"
                style={{
                  background: isRecording 
                    ? `radial-gradient(circle, rgba(124, 159, 217, ${0.3 + audioLevel / 300}) 0%, transparent 70%)`
                    : 'radial-gradient(circle, rgba(124, 159, 217, 0.2) 0%, transparent 70%)'
                }}
              />
              
              {/* Cauldron image */}
              <img 
                src={cauldronImage}
                alt="炼丹炉"
                className="relative z-10 w-11/12 h-11/12 object-contain transition-all duration-300"
                style={{
                  filter: isRecording 
                    ? `drop-shadow(0 0 ${20 + audioLevel / 5}px rgba(124, 159, 217, ${0.6 + audioLevel / 200}))`
                    : 'drop-shadow(0 0 20px rgba(124, 159, 217, 0.4))',
                  transform: isRecording ? `scale(${1 + audioLevel / 2000})` : 'scale(1)',
                }}
              />

              {/* Status text overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-4">
                  {!isRecording ? (
                    <p 
                      className="text-white/90 mb-2"
                      style={{ 
                        fontFamily: "'Noto Serif SC', serif",
                        fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
                        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                      }}
                    >
                      准备倾诉
                    </p>
                  ) : (
                    <>
                      <p 
                        className="text-white mb-2 sm:mb-3"
                        style={{ 
                          fontFamily: "'Noto Serif SC', serif",
                          fontSize: 'clamp(1.3rem, 4.5vw, 1.8rem)',
                          textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                        }}
                      >
                        正在聆听...
                      </p>
                      <p 
                        className="text-[#7c9fd9] mb-3 sm:mb-4"
                        style={{ 
                          fontFamily: "'Noto Serif SC', serif",
                          fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                          fontWeight: 'bold',
                          textShadow: '0 0 15px rgba(124, 159, 217, 0.8)'
                        }}
                      >
                        {formatTime(duration)}
                      </p>
                      {/* Audio level visualizer */}
                      <div className="flex items-end justify-center gap-1 h-8 sm:h-12">
                        {[...Array(7)].map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 sm:w-2 bg-gradient-to-t from-[#7c9fd9] to-[#d4a5d9] rounded-full transition-all duration-150"
                            style={{
                              height: `${20 + (Math.sin(Date.now() / 200 + i) + 1) * 15}%`,
                              opacity: 0.6 + (Math.sin(Date.now() / 200 + i) + 1) * 0.2,
                            }}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Instruction text */}
          <p 
            className="text-white/60 text-center mb-6 sm:mb-8 px-6 sm:px-8 text-sm sm:text-base"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            {!isRecording 
              ? '点击下方按钮，开始倾诉你的心境'
              : '炼丹炉正在聆听你的心声，请继续倾诉...'}
          </p>
        </div>

        {/* Recording button at bottom */}
        <div className="pb-12 sm:pb-16 px-4 sm:px-6 flex justify-center">
          {!isRecording ? (
            <button
              onClick={handleStartRecording}
              className="group relative"
            >
              {/* Outer glow ring */}
              <div className="absolute inset-0 -m-6 sm:-m-8 bg-gradient-to-r from-[#7c9fd9]/30 to-[#d4a5d9]/30 rounded-full blur-xl group-hover:from-[#7c9fd9]/50 group-hover:to-[#d4a5d9]/50 transition-all" />
              
              {/* Button circle */}
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-xl rounded-full border-4 border-white/30 flex items-center justify-center group-hover:border-white/50 transition-all group-hover:scale-110 shadow-2xl">
                <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white drop-shadow-lg" fill="none" viewBox="0 0 48 56">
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
              </div>
              
              {/* Pulse animation rings */}
              <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping" style={{ animationDuration: '2s' }} />
            </button>
          ) : (
            <button
              onClick={handleStopRecording}
              className="group relative"
            >
              {/* Outer glow ring - stronger when recording */}
              <div className="absolute inset-0 -m-6 sm:-m-8 bg-gradient-to-r from-[#d4a5d9]/50 to-[#7c9fd9]/50 rounded-full blur-xl animate-pulse" />
              
              {/* Button circle - red tint when recording */}
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-[#ff6b9d]/30 to-[#c9a461]/30 backdrop-blur-xl rounded-full border-4 border-[#ff6b9d]/50 flex items-center justify-center group-hover:border-[#ff6b9d]/70 transition-all shadow-2xl">
                <MicOff className="w-12 h-12 sm:w-16 sm:h-16 text-white drop-shadow-lg" />
              </div>
              
              {/* Multiple pulse animation rings */}
              {[...Array(3)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute inset-0 rounded-full border-2 border-[#ff6b9d]/30 animate-ping" 
                  style={{ 
                    animationDuration: '1.5s',
                    animationDelay: `${i * 0.5}s`
                  }} 
                />
              ))}
            </button>
          )}
        </div>

        {/* Helper text at bottom */}
        <div className="pb-6 sm:pb-8 text-center">
          <p 
            className="text-white/40 text-xs sm:text-sm"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            {!isRecording ? '点击开始录音' : '点击停止录音'}
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes float-particle {
          0%, 100% { 
            transform: translateY(0) translateX(0); 
            opacity: 0.3;
          }
          50% { 
            transform: translateY(-30px) translateX(10px); 
            opacity: 0.8;
          }
        }
        @keyframes sound-wave {
          0% {
            opacity: 0.6;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(2);
          }
        }
        @keyframes glow-pearl {
          0%, 100% { 
            opacity: 0.4; 
            transform: scale(1);
          }
          50% { 
            opacity: 1; 
            transform: scale(1.2);
          }
        }
        @keyframes glow-intense {
          0%, 100% { 
            opacity: 0.6; 
            transform: scale(1.2);
            box-shadow: 0 0 10px rgba(124, 159, 217, 0.8);
          }
          50% { 
            opacity: 1; 
            transform: scale(1.5);
            box-shadow: 0 0 20px rgba(124, 159, 217, 1);
          }
        }
      `}</style>
    </div>
  );
}