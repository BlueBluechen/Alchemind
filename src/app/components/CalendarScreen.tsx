import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface CalendarScreenProps {
  onBack: () => void;
}

export function CalendarScreen({ onBack }: CalendarScreenProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  // Mock data for demonstration
  const emotionData: { [key: number]: { color: string; intensity: number } } = {
    5: { color: '#7c9fd9', intensity: 0.8 },
    8: { color: '#d4a5d9', intensity: 0.6 },
    12: { color: '#c9a461', intensity: 0.4 },
    15: { color: '#7c9fd9', intensity: 0.9 },
    18: { color: '#9b7ebd', intensity: 0.5 },
    22: { color: '#d4a5d9', intensity: 0.7 },
    25: { color: '#7c9fd9', intensity: 0.6 },
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#7c9fd9] rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-10 w-80 h-80 bg-[#d4a5d9] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="pt-8 pb-6 px-6">
          <button
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span style={{ fontFamily: "'Noto Serif SC', serif" }}>返回</span>
          </button>
          
          <div className="text-center">
            <div className="inline-block px-8 py-3 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-md rounded-full border border-white/30">
              <span className="text-white/90" style={{ fontFamily: "'Ma Shan Zheng', cursive", fontSize: '1.5rem', letterSpacing: '0.1em' }}>
                赛博修仙馆
              </span>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 px-6 pb-8">
          <div className="max-w-2xl mx-auto">
            <h2 
              className="text-center mb-8 text-white"
              style={{ fontFamily: "'Ma Shan Zheng', cursive", fontSize: '2rem', textShadow: '0 0 20px rgba(124, 159, 217, 0.5)' }}
            >
              修炼日历
            </h2>

            {/* Calendar card */}
            <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20">
              {/* Month navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={prevMonth}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                
                <h3 
                  className="text-white"
                  style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1.25rem' }}
                >
                  {currentMonth.getFullYear()}年 {months[currentMonth.getMonth()]}
                </h3>
                
                <button
                  onClick={nextMonth}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Week days */}
              <div className="grid grid-cols-7 gap-2 mb-3">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="text-center py-2 text-white/60"
                    style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '0.875rem' }}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-2">
                {[...Array(firstDay)].map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1;
                  const hasEmotion = emotionData[day];
                  
                  return (
                    <div
                      key={day}
                      className="aspect-square relative group cursor-pointer"
                    >
                      <div
                        className={`w-full h-full rounded-xl flex items-center justify-center transition-all ${
                          hasEmotion
                            ? 'hover:scale-105 shadow-lg'
                            : 'hover:bg-white/10'
                        }`}
                        style={
                          hasEmotion
                            ? {
                                background: `linear-gradient(135deg, ${hasEmotion.color}${Math.round(hasEmotion.intensity * 255).toString(16).padStart(2, '0')}, ${hasEmotion.color}${Math.round(hasEmotion.intensity * 128).toString(16).padStart(2, '0')})`,
                                boxShadow: `0 0 15px ${hasEmotion.color}40`
                              }
                            : {}
                        }
                      >
                        <span
                          className="text-white"
                          style={{ fontFamily: "'Noto Serif SC', serif" }}
                        >
                          {day}
                        </span>
                      </div>
                      
                      {hasEmotion && (
                        <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#c9a461] rounded-full shadow-lg" style={{ boxShadow: '0 0 8px #c9a461' }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-6 bg-gradient-to-br from-[#c9a461]/20 to-[#7c9fd9]/20 backdrop-blur-xl rounded-2xl p-5 border border-[#c9a461]/30">
              <h4 
                className="mb-3 text-white"
                style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1rem' }}
              >
                颜色含义
              </h4>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#7c9fd9]" style={{ boxShadow: '0 0 10px #7c9fd9' }} />
                  <span className="text-sm text-white/80" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                    深度炼化
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#d4a5d9]" style={{ boxShadow: '0 0 10px #d4a5d9' }} />
                  <span className="text-sm text-white/80" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                    平和炼化
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#c9a461]" style={{ boxShadow: '0 0 10px #c9a461' }} />
                  <span className="text-sm text-white/80" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                    轻度炼化
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c9a461]" style={{ boxShadow: '0 0 8px #c9a461' }} />
                  <span className="text-sm text-white/80" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                    已完成
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20">
                <p className="text-2xl mb-1 text-[#7c9fd9]" style={{ fontFamily: "'Noto Serif SC', serif", textShadow: '0 0 10px rgba(124, 159, 217, 0.8)' }}>
                  7
                </p>
                <p className="text-sm text-white/70" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  本月炼丹
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20">
                <p className="text-2xl mb-1 text-[#d4a5d9]" style={{ fontFamily: "'Noto Serif SC', serif", textShadow: '0 0 10px rgba(212, 165, 217, 0.8)' }}>
                  21
                </p>
                <p className="text-sm text-white/70" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  连续天数
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center border border-white/20">
                <p className="text-2xl mb-1 text-[#c9a461]" style={{ fontFamily: "'Noto Serif SC', serif", textShadow: '0 0 10px rgba(201, 164, 97, 0.8)' }}>
                  45
                </p>
                <p className="text-sm text-white/70" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  总计炼丹
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer quote */}
        <div className="pb-8 px-6 text-center">
          <p 
            className="text-white/50 text-sm italic"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            "日日修心，月月精进"
          </p>
        </div>
      </div>
    </div>
  );
}