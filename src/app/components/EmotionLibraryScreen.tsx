import { ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';

interface EmotionLibraryScreenProps {
  onBack: () => void;
}

export function EmotionLibraryScreen({ onBack }: EmotionLibraryScreenProps) {
  const records = [
    { date: '2026-1-17', emotions: '平静、勇气、希望', note: '今天感觉好多了', color: '#7c9fd9' },
    { date: '2026-1-16', emotions: '焦虑、自责', note: '工作压力有点大', color: '#d4a5d9' },
    { date: '2026-1-15', emotions: '喜悦、感恩', note: '完成了一个重要项目', color: '#c9a461' },
    { date: '2026-1-14', emotions: '害怕、担心', note: '面对新挑战', color: '#9b7ebd' },
    { date: '2026-1-13', emotions: '温柔、接纳', note: '学会了放下', color: '#d4a5b0' },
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
        <div className="flex-1 px-4 sm:px-6 pb-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <h2 
                className="mb-2 text-white whitespace-nowrap"
                style={{ 
                  fontFamily: "'Ma Shan Zheng', cursive", 
                  fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                  textShadow: '0 0 20px rgba(124, 159, 217, 0.5)' 
                }}
              >
                我的丹药库
              </h2>
              <p 
                className="text-white/70 text-sm sm:text-base"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                你炼化过的每一份情绪，都是成长的见证
              </p>
            </div>

            {/* Stats overview */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 text-center border border-white/20">
                <p 
                  className="mb-1 text-[#7c9fd9]"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
                    textShadow: '0 0 10px rgba(124, 159, 217, 0.8)' 
                  }}
                >
                  45
                </p>
                <p 
                  className="text-white/70 text-xs sm:text-sm"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  总炼化数
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 text-center border border-white/20">
                <p 
                  className="mb-1 text-[#d4a5d9]"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
                    textShadow: '0 0 10px rgba(212, 165, 217, 0.8)' 
                  }}
                >
                  7
                </p>
                <p 
                  className="text-white/70 text-xs sm:text-sm"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  本周炼丹
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 text-center border border-white/20">
                <p 
                  className="mb-1 text-[#c9a461]"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
                    textShadow: '0 0 10px rgba(201, 164, 97, 0.8)' 
                  }}
                >
                  21
                </p>
                <p 
                  className="text-white/70 text-xs sm:text-sm"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  连续天数
                </p>
              </div>
            </div>

            {/* Records list */}
            <div className="space-y-3 sm:space-y-4">
              {records.map((record, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-white/15 to-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-white/20 hover:border-white/40 transition-all cursor-pointer group"
                  style={{
                    animation: `fade-in-up ${0.2 + index * 0.1}s ease-out backwards`
                  }}
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* Date badge */}
                    <div className="flex-shrink-0">
                      <div 
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2"
                        style={{ 
                          borderColor: record.color,
                          background: `${record.color}20`,
                          boxShadow: `0 0 15px ${record.color}40`
                        }}
                      >
                        <CalendarIcon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: record.color }} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <p 
                          className="text-white/90 text-sm sm:text-base"
                          style={{ fontFamily: "'Noto Serif SC', serif" }}
                        >
                          {record.date}
                        </p>
                        <div className="flex gap-1">
                          {record.emotions.split('、').slice(0, 2).map((emotion, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-full text-xs"
                              style={{
                                background: `${record.color}30`,
                                color: record.color,
                                border: `1px solid ${record.color}50`
                              }}
                            >
                              {emotion}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <p 
                        className="text-white/60 text-xs sm:text-sm mb-2"
                        style={{ fontFamily: "'Noto Serif SC', serif" }}
                      >
                        {record.emotions}
                      </p>
                      
                      {record.note && (
                        <p 
                          className="text-white/50 text-xs sm:text-sm italic"
                          style={{ fontFamily: "'Noto Serif SC', serif" }}
                        >
                          "{record.note}"
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Insight card */}
            <div className="mt-6 sm:mt-8 bg-gradient-to-br from-[#c9a461]/20 to-[#7c9fd9]/20 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-[#c9a461]/30">
              <h4 
                className="mb-3 text-white text-sm sm:text-base"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                💡 修炼洞察
              </h4>
              <p 
                className="text-white/80 text-xs sm:text-sm leading-relaxed"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                本周你共炼化了7次情绪，比上周增加了2次。你最常出现的情绪是"焦虑"和"自责"，建议多关注自我接纳和正念修行。继续保持每日炼丹的好习惯！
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
            "每一次记录，都是对自己的温柔陪伴"
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
