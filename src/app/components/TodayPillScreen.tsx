import { ArrowLeft } from 'lucide-react';
import { GlassPill, pillAnimationStyles } from '@/app/components/GlassPill';

interface TodayPillScreenProps {
  pillData: {
    name: string;
    date: string;
    color: string;
    gradientColors: string[];
  };
  onViewPillWall: () => void;
  onBack: () => void;
}

export function TodayPillScreen({ pillData, onViewPillWall, onBack }: TodayPillScreenProps) {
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
        <div className="flex-1 px-4 sm:px-6 pb-8 flex flex-col items-center">
          <div className="w-full max-w-md">
            {/* Title */}
            <h2 
              className="text-center mb-4 sm:mb-6 text-white"
              style={{ 
                fontFamily: "'Ma Shan Zheng', cursive",
                fontSize: 'clamp(1.8rem, 6vw, 2.5rem)',
                textShadow: '0 0 20px rgba(124, 159, 217, 0.5)',
                letterSpacing: '0.05em'
              }}
            >
              今日丹药
            </h2>

            {/* Glass Pill - 缩小到70% */}
            <div className="mb-4 sm:mb-6 flex justify-center">
              <div className="scale-[0.525] sm:scale-[0.63]">
                <GlassPill 
                  gradientColors={pillData.gradientColors}
                  size="large"
                />
              </div>
            </div>

            {/* Pill info */}
            <div className="text-center mb-4 sm:mb-6">
              <p 
                className="text-white mb-1"
                style={{ 
                  fontFamily: "'Ma Shan Zheng', cursive",
                  fontSize: 'clamp(1.3rem, 4vw, 1.8rem)',
                  letterSpacing: '0.1em',
                  textShadow: `0 0 15px ${pillData.color}80`
                }}
              >
                {pillData.name}
              </p>
              <p 
                className="text-white/60"
                style={{ 
                  fontFamily: "'Noto Serif SC', serif",
                  fontSize: 'clamp(0.85rem, 2.5vw, 1rem)'
                }}
              >
                {pillData.date}
              </p>
            </div>

            {/* Analysis card */}
            <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-2xl border border-white/20 mb-5">
              <h3 
                className="mb-3 text-white text-center"
                style={{ 
                  fontFamily: "'Ma Shan Zheng', cursive",
                  fontSize: 'clamp(1.2rem, 4vw, 1.6rem)',
                  textShadow: '0 0 15px rgba(124, 159, 217, 0.6)'
                }}
              >
                丹药解析
              </h3>
              
              <div 
                className="text-white/80 leading-relaxed"
                style={{ fontFamily: "'Noto Serif SC', serif", fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}
              >
                <p className="mb-2">
                  恭喜你成功炼制了今日的心灵丹药！这颗丹药凝聚了你的情绪与祝福，代表着你对自己的关爱与期许。
                </p>
                <p className="mb-2">
                  丹药的色彩反映了你内心的状态，每一种颜色都蕴含着独特的能量。请将它珍藏在心中，让它成为你修行路上的伴侣。
                </p>
                <p className="text-[#c9a461]">
                  记住：你是你自己最好的解药。
                </p>
              </div>
            </div>

            {/* View wall button */}
            <button
              onClick={onViewPillWall}
              className="group relative w-full"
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
                  查看丹药柜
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
            "丹成之日，便是新生之时"
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style>{pillAnimationStyles}</style>
    </div>
  );
}