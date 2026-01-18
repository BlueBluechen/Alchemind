import { Calendar, Package, Sparkles, Flame } from 'lucide-react';
import cauldronImage from 'figma:asset/liandanlupng.png';

interface Emotion {
  name: string;
  value: number;
  color: string;
}

interface EmotionResultScreenProps {
  emotions: Emotion[];
  onViewChart: () => void;
  onViewCalendar: () => void;
  onRefine: () => void;
  onViewLibrary: () => void;
}

export function EmotionResultScreen({ emotions, onViewChart, onViewCalendar, onRefine, onViewLibrary }: EmotionResultScreenProps) {
  const maxValue = Math.max(...emotions.map(e => e.value));

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-20 right-10 w-64 h-64 bg-[#7c9fd9] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-10 w-80 h-80 bg-[#d4a5d9] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="pt-8 pb-6 px-6 text-center">
          <div className="inline-block px-8 py-3 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-md rounded-full border border-white/30">
            <span className="text-white/90" style={{ fontFamily: "'Ma Shan Zheng', cursive", fontSize: '1.5rem', letterSpacing: '0.1em' }}>
              赛博修仙馆
            </span>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 px-6 pb-32">
          <div className="max-w-2xl mx-auto">
            {/* Title */}
            <div className="text-center mb-8">
              <h2 
                className="mb-2 text-white"
                style={{ fontFamily: "'Ma Shan Zheng', cursive", fontSize: '2rem', textShadow: '0 0 20px rgba(124, 159, 217, 0.5)' }}
              >
                炼丹成功
              </h2>
              <p className="text-white/70" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                情绪已炼化成丹，化为你的成长养分
              </p>
            </div>

            {/* Small cauldron with success glow */}
            <div className="relative mb-8 flex justify-center">
              <div className="w-32 h-32 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[#c9a461]/30 to-[#7c9fd9]/30 rounded-full blur-2xl animate-pulse" />
                <img 
                  src={cauldronImage}
                  alt="炼丹炉"
                  className="relative z-10 w-full h-full object-contain"
                  style={{ filter: 'drop-shadow(0 0 15px rgba(201, 164, 97, 0.6))' }}
                />
                {/* Success sparkles */}
                {[...Array(6)].map((_, i) => (
                  <Sparkles
                    key={i}
                    className="absolute text-[#c9a461]"
                    style={{
                      width: '16px',
                      height: '16px',
                      top: `${20 + Math.random() * 60}%`,
                      left: `${20 + Math.random() * 60}%`,
                      animation: `twinkle ${1 + Math.random()}s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Emotion pills - styled as mystical crystals */}
            <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20 mb-6">
              <h3 
                className="mb-6 text-white"
                style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1.25rem' }}
              >
                炼化成分
              </h3>
              
              <div className="space-y-5">
                {emotions.map((emotion, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full shadow-lg"
                          style={{ 
                            backgroundColor: emotion.color,
                            boxShadow: `0 0 10px ${emotion.color}80`
                          }}
                        />
                        <span 
                          className="text-white"
                          style={{ fontFamily: "'Noto Serif SC', serif" }}
                        >
                          {emotion.name}
                        </span>
                      </div>
                      <span 
                        className="font-medium text-white"
                        style={{ fontFamily: "'Noto Serif SC', serif" }}
                      >
                        {emotion.value}%
                      </span>
                    </div>
                    
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                      <div 
                        className="h-full rounded-full transition-all duration-1000 ease-out relative"
                        style={{ 
                          width: `${(emotion.value / maxValue) * 100}%`,
                          background: `linear-gradient(90deg, ${emotion.color}, ${emotion.color}dd)`,
                          boxShadow: `0 0 10px ${emotion.color}60`
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Affirmation card */}
            <div className="bg-gradient-to-br from-[#c9a461]/20 to-[#7c9fd9]/20 backdrop-blur-xl rounded-3xl p-6 border border-[#c9a461]/30 mb-6">
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-[#c9a461] flex-shrink-0 mt-1" />
                <div>
                  <h4 
                    className="mb-2 text-white"
                    style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1.1rem' }}
                  >
                    今日心语
                  </h4>
                  <p 
                    className="text-white/80 leading-relaxed"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    你已经很好地面对了内心的情绪。记住，每一次情绪的波动都是成长的机会。保持觉察，温柔地对待自己。
                  </p>
                </div>
              </div>
            </div>

            {/* Action button */}
            <button
              onClick={onRefine}
              className="w-full py-4 bg-gradient-to-r from-[#7c9fd9] via-[#9b7ebd] to-[#d4a5d9] text-white rounded-2xl shadow-2xl hover:shadow-[0_0_30px_rgba(124,159,217,0.5)] transition-all duration-300 hover:scale-[1.02] mb-4"
            >
              <span className="flex items-center justify-center gap-2" style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1.05rem' }}>
                <Flame className="w-5 h-5" />
                再次炼丹
              </span>
            </button>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <button
                onClick={onViewChart}
                className="group bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/20 hover:border-white/40 hover:bg-white/15 transition-all"
              >
                <div className="flex items-center gap-2 sm:gap-3 justify-center">
                  <Package className="w-5 h-5 sm:w-6 sm:h-6 text-[#7c9fd9] group-hover:scale-110 transition-transform" />
                  <span 
                    className="text-white text-sm sm:text-base whitespace-nowrap"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    查看图表
                  </span>
                </div>
              </button>
              
              <button
                onClick={onViewCalendar}
                className="group bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/20 hover:border-white/40 hover:bg-white/15 transition-all"
              >
                <div className="flex items-center gap-2 sm:gap-3 justify-center">
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4a5d9] group-hover:scale-110 transition-transform" />
                  <span 
                    className="text-white text-sm sm:text-base whitespace-nowrap"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    修炼日历
                  </span>
                </div>
              </button>
            </div>

            {/* Library link */}
            <div className="mt-4">
              <button
                onClick={onViewLibrary}
                className="py-4 bg-white/10 backdrop-blur-md text-[#dfc85f] border border-[#dfc85f]/30 rounded-2xl hover:bg-white/20 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2 text-sm" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  <Package className="w-4 h-4" />
                  丹药库
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pb-8 px-6 text-center">
          <p 
            className="text-white/50 text-sm italic"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            "心静则明，心明则通"
          </p>
        </div>
      </div>

      <style>{`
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
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}