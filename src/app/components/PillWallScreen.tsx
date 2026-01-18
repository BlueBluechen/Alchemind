import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { GlassPill, pillAnimationStyles } from '@/app/components/GlassPill';

interface PillWallScreenProps {
  pills: PillData[];
  onBack: () => void;
  onRestart: () => void;
}

interface PillData {
  name: string;
  date: string;
  color: string;
  gradientColors: string[];
  type: 'positive' | 'negative';
  glowColor: string;
}

export function PillWallScreen({ pills: userPills, onBack, onRestart }: PillWallScreenProps) {
  const [currentPage, setCurrentPage] = useState(0);
  
  // Use only user pills, no sample data needed
  const pills = userPills;
  const pillsPerPage = 9; // 3 columns x 3 rows
  const totalPages = Math.ceil(Math.max(pills.length, 1) / pillsPerPage);

  const getCurrentPagePills = () => {
    const start = currentPage * pillsPerPage;
    return pills.slice(start, start + pillsPerPage);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
  };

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
          <div className="max-w-3xl mx-auto">
            {/* Title section */}
            <div className="text-center mb-6 sm:mb-8">
              <h2 
                className="mb-2 text-white"
                style={{ 
                  fontFamily: "'Ma Shan Zheng', cursive", 
                  fontSize: 'clamp(1.8rem, 6vw, 2.5rem)',
                  textShadow: '0 0 20px rgba(124, 159, 217, 0.5)',
                  letterSpacing: '0.05em'
                }}
              >
                我是我的解药
              </h2>
              <p 
                className="text-white/60"
                style={{ 
                  fontFamily: "'Noto Serif SC', serif",
                  fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)'
                }}
              >
                修仙等级 v2
              </p>
            </div>

            {/* Medicine Cabinet */}
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 mb-6">
              {/* Cabinet top decoration */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-3 bg-gradient-to-r from-[#c9a461] to-[#dfc85f] rounded-full shadow-lg" />
              
              {/* Navigation arrows */}
              {currentPage > 0 && (
                <button
                  onClick={handlePrevPage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </button>
              )}
              
              {currentPage < totalPages - 1 && (
                <button
                  onClick={handleNextPage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </button>
              )}

              {/* Pills grid - 3 columns */}
              {pills.length > 0 ? (
                <>
                  <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-6">
                    {getCurrentPagePills().map((pill, index) => (
                      <div
                        key={`${currentPage}-${index}`}
                        className="group relative flex flex-col items-center"
                        style={{
                          animation: `fade-in-up ${0.2 + index * 0.1}s ease-out backwards`
                        }}
                      >
                        {/* Glass Pill - same component as Frame9 */}
                        <div className="mb-3">
                          <GlassPill 
                            gradientColors={pill.gradientColors}
                            size="small"
                          />
                        </div>

                        {/* Label below pill */}
                        <div className="text-center w-full px-1">
                          <p 
                            className="text-white mb-1 truncate"
                            style={{ 
                              fontFamily: "'Noto Serif SC', serif",
                              fontSize: 'clamp(0.8rem, 2vw, 0.95rem)'
                            }}
                          >
                            {pill.name}
                          </p>
                          <p 
                            className="text-white/50 text-xs"
                            style={{ fontFamily: "'Noto Serif SC', serif" }}
                          >
                            {pill.date}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination dots */}
                  {totalPages > 1 && (
                    <div className="flex justify-center gap-2">
                      {[...Array(totalPages)].map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentPage(index)}
                          className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                            index === currentPage
                              ? 'bg-white w-6 sm:w-8'
                              : 'bg-white/30 hover:bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <p 
                    className="text-white/60 mb-2"
                    style={{ 
                      fontFamily: "'Noto Serif SC', serif",
                      fontSize: 'clamp(1rem, 3vw, 1.2rem)'
                    }}
                  >
                    还没有炼制丹药
                  </p>
                  <p 
                    className="text-white/40 text-sm"
                    style={{ fontFamily: "'Noto Serif SC', serif" }}
                  >
                    开始你的第一次炼丹之旅吧
                  </p>
                </div>
              )}
            </div>

            {/* Legend */}
            <div className="bg-gradient-to-br from-[#c9a461]/20 to-[#7c9fd9]/20 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-[#c9a461]/30 mb-6">
              <h4 
                className="mb-3 text-white text-sm sm:text-base"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                💡 丹药说明
              </h4>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#f4a261] to-[#e76f51]" style={{ boxShadow: '0 0 10px #f4a26180' }} />
                  <span className="text-sm text-white/80" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                    暖色 - 正面情绪
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#7cb8e8] to-[#4a6fa5]" style={{ boxShadow: '0 0 10px #7cb8e880' }} />
                  <span className="text-sm text-white/80" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                    冷色 - 负面情绪
                  </span>
                </div>
              </div>
              
              <p className="mt-3 text-xs text-white/60" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                每颗丹药都保留了炼制时的独特渐变色彩
              </p>
            </div>

            {/* Action button */}
            <button
              className="group relative w-full"
              onClick={onRestart}
            >
              {/* Outer glow */}
              <div className="absolute inset-0 -m-2 bg-gradient-to-r from-[#7c9fd9]/40 to-[#d4a5d9]/40 rounded-full blur-xl group-hover:from-[#7c9fd9]/60 group-hover:to-[#d4a5d9]/60 transition-all" />
              
              {/* Button */}
              <div className="relative bg-gradient-to-r from-white/25 to-white/15 backdrop-blur-xl rounded-full py-3 sm:py-4 px-8 border border-white/30 shadow-2xl group-hover:border-white/50 transition-all">
                <span 
                  className="text-white text-center block"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1rem, 3vw, 1.3rem)'
                  }}
                >
                  返回炼丹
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
            "每一颗丹药，都是一次心灵的蜕变"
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
        ${pillAnimationStyles}
      `}</style>
    </div>
  );
}