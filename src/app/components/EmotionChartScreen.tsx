import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface Emotion {
  name: string;
  value: number;
  color: string;
}

interface EmotionChartScreenProps {
  emotions: Emotion[];
  onAddMore: () => void;
  onBack: () => void;
}

export function EmotionChartScreen({ emotions: initialEmotions, onAddMore, onBack }: EmotionChartScreenProps) {
  // Use state to allow users to adjust emotion values
  const [emotions, setEmotions] = useState(initialEmotions);

  const handleValueChange = (index: number, newValue: number) => {
    const updatedEmotions = [...emotions];
    updatedEmotions[index] = { ...updatedEmotions[index], value: newValue };
    setEmotions(updatedEmotions);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0d0a1a] via-[#1a1530] to-[#2a2745] overflow-hidden">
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
        <div className="flex-1 px-4 sm:px-6 pb-8 flex flex-col">
          <div className="w-full max-w-md mx-auto flex flex-col" style={{ minHeight: 'calc(100vh - 200px)' }}>
            {/* Title */}
            <h2 
              className="text-center mb-6 sm:mb-8 text-white whitespace-nowrap"
              style={{ 
                fontFamily: "'Ma Shan Zheng', cursive", 
                fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                textShadow: '0 0 20px rgba(124, 159, 217, 0.5)' 
              }}
            >
              情绪成分分析
            </h2>

            <p 
              className="text-center mb-6 text-white/70 text-sm sm:text-base"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              拖动滑块调整情绪程度，准确反映你的内心状态
            </p>

            {/* Emotion sliders - 占据2/3高度 */}
            <div className="flex-1 max-h-[55vh] flex flex-col justify-around mb-8">
              {emotions.slice(0, 3).map((emotion, index) => (
                <div key={index} className="space-y-3">
                  {/* Emotion name and value */}
                  <div className="flex items-center justify-between">
                    <p 
                      className="text-white"
                      style={{ 
                        fontFamily: "'Noto Serif SC', serif", 
                        fontSize: 'clamp(1rem, 3vw, 1.3rem)' 
                      }}
                    >
                      {emotion.name}
                    </p>
                    <p 
                      className="font-bold tabular-nums"
                      style={{ 
                        fontFamily: "'Noto Serif SC', serif",
                        fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                        color: emotion.color,
                        textShadow: `0 0 15px ${emotion.color}80`
                      }}
                    >
                      {emotion.value}
                    </p>
                  </div>

                  {/* Slider container */}
                  <div className="relative">
                    {/* Track background */}
                    <div className="h-4 sm:h-5 bg-white/10 rounded-full overflow-hidden border border-white/20">
                      {/* Filled portion */}
                      <div 
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${emotion.value}%`,
                          background: `linear-gradient(to right, ${emotion.color}, ${emotion.color}99)`,
                          boxShadow: `0 0 20px ${emotion.color}60, inset 0 0 10px ${emotion.color}40`
                        }}
                      />
                    </div>

                    {/* Slider input */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={emotion.value}
                      onChange={(e) => handleValueChange(index, parseInt(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      style={{ margin: 0 }}
                    />

                    {/* Slider thumb (visual indicator) */}
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-3 pointer-events-none transition-all duration-300"
                      style={{
                        left: `calc(${emotion.value}% - 12px)`,
                        background: emotion.color,
                        borderColor: 'white',
                        boxShadow: `0 0 20px ${emotion.color}, 0 2px 10px rgba(0,0,0,0.5)`
                      }}
                    >
                      {/* Inner glow */}
                      <div 
                        className="absolute inset-1 rounded-full"
                        style={{
                          background: `radial-gradient(circle, white, ${emotion.color})`
                        }}
                      />
                    </div>

                    {/* Scale markers */}
                    <div className="flex justify-between mt-2 px-1">
                      {[0, 25, 50, 75, 100].map((mark) => (
                        <div key={mark} className="flex flex-col items-center">
                          <div className="w-px h-2 bg-white/20" />
                          <span 
                            className="text-white/40 text-[10px] sm:text-xs mt-1"
                            style={{ fontFamily: "'Noto Serif SC', serif" }}
                          >
                            {mark}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual bar charts - 三个柱图从左到右排布 */}
            <div className="flex items-end justify-around h-32 sm:h-40 mb-8 gap-4">
              {emotions.slice(0, 3).map((emotion, index) => (
                <div key={index} className="flex-1 flex flex-col items-center h-full">
                  <div className="flex-1 flex items-end w-full max-w-[80px]">
                    <div 
                      className="w-full rounded-t-lg transition-all duration-500"
                      style={{
                        height: `${emotion.value}%`,
                        minHeight: '20px',
                        background: `linear-gradient(to top, ${emotion.color}, ${emotion.color}99)`,
                        boxShadow: `0 0 25px ${emotion.color}80, 0 0 40px ${emotion.color}40`
                      }}
                    >
                      {/* Glow effect */}
                      <div 
                        className="w-full h-full rounded-t-lg blur-md opacity-50"
                        style={{
                          background: `linear-gradient(to top, ${emotion.color}, transparent)`
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue button */}
            <button
              onClick={onAddMore}
              className="group relative w-full mt-auto"
            >
              {/* Outer glow */}
              <div className="absolute inset-0 -m-2 bg-gradient-to-r from-[#7c9fd9]/40 to-[#d4a5d9]/40 rounded-full blur-xl group-hover:from-[#7c9fd9]/60 group-hover:to-[#d4a5d9]/60 transition-all" />
              
              {/* Button */}
              <div className="relative bg-gradient-to-r from-white/25 to-white/15 backdrop-blur-xl rounded-full py-3 sm:py-4 px-8 border border-white/30 shadow-2xl group-hover:border-white/50 transition-all">
                <span 
                  className="text-white text-center block"
                  style={{ 
                    fontFamily: "'Noto Serif SC', serif",
                    fontSize: 'clamp(1rem, 3vw, 1.5rem)'
                  }}
                >
                  加料修炼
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
            "了解情绪，方能驾驭情绪"
          </p>
        </div>
      </div>

      {/* Custom styles for better slider appearance */}
      <style>{`
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 28px;
          height: 28px;
          cursor: pointer;
        }
        input[type="range"]::-moz-range-thumb {
          width: 28px;
          height: 28px;
          cursor: pointer;
          border: none;
          background: transparent;
        }
      `}</style>
    </div>
  );
}