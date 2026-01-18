import { Mic, Send } from 'lucide-react';
import { useState } from 'react';

interface EmotionInputScreenProps {
  onSubmit: (text: string) => void;
}

export function EmotionInputScreen({ onSubmit }: EmotionInputScreenProps) {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleSubmit = () => {
    if (input.trim()) {
      onSubmit(input);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#fdf6f8] via-[#f5f0f8] to-[#f0f3f9] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#9b7ebd]/20 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col h-screen">
        {/* Header */}
        <div className="pt-8 pb-6 px-6 text-center">
          <div className="inline-block px-6 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[#9b7ebd]/20 mb-4">
            <span className="text-sm text-[#5a4f65]" style={{ fontFamily: "'ZCOOL XiaoWei', serif" }}>
              心境修炼馆
            </span>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-32">
          {/* Decorative lotus center */}
          <div className="relative mb-12">
            <div className="w-48 h-48 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#9b7ebd]/10 via-[#d4a5b0]/10 to-[#e8b4c8]/10 rounded-full blur-2xl animate-pulse" />
              
              <svg className="w-32 h-32 relative z-10" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="20" fill="url(#gradientCenter)" />
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <ellipse
                    key={i}
                    cx="100"
                    cy="70"
                    rx="15"
                    ry="35"
                    fill={`url(#gradientPetal${i % 3})`}
                    opacity="0.8"
                    transform={`rotate(${angle} 100 100)`}
                  />
                ))}
                <defs>
                  <linearGradient id="gradientCenter" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c9a461" />
                    <stop offset="100%" stopColor="#d4a5b0" />
                  </linearGradient>
                  <linearGradient id="gradientPetal0" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9b7ebd" />
                    <stop offset="100%" stopColor="#c4b5d6" />
                  </linearGradient>
                  <linearGradient id="gradientPetal1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d4a5b0" />
                    <stop offset="100%" stopColor="#f0d5dd" />
                  </linearGradient>
                  <linearGradient id="gradientPetal2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e8b4c8" />
                    <stop offset="100%" stopColor="#f0d5dd" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <h2 
            className="mb-2 text-[#2d2637]"
            style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1.75rem' }}
          >
            倾诉此刻心境
          </h2>
          
          <p className="text-[#8c7997] mb-8 text-center" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            无论是喜悦还是忧愁，都可以在这里安放
          </p>
        </div>

        {/* Input area */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white/80 to-transparent backdrop-blur-sm">
          <div className="max-w-2xl mx-auto">
            <div className="relative flex items-center gap-3 bg-white/80 backdrop-blur-md rounded-3xl p-2 shadow-lg border border-[#9b7ebd]/20">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="输入你此刻的感受..."
                className="flex-1 px-4 py-3 bg-transparent outline-none text-[#2d2637] placeholder:text-[#8c7997]"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              />
              
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`p-3 rounded-full transition-all ${
                  isRecording 
                    ? 'bg-[#d4a5b0] text-white scale-110' 
                    : 'bg-[#f5f0f8] text-[#9b7ebd] hover:bg-[#9b7ebd] hover:text-white'
                }`}
              >
                <Mic className="w-5 h-5" />
              </button>
              
              <button
                onClick={handleSubmit}
                disabled={!input.trim()}
                className="p-3 rounded-full bg-gradient-to-r from-[#9b7ebd] to-[#d4a5b0] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all hover:scale-105"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-center text-xs text-[#8c7997] mt-3" style={{ fontFamily: "'Noto Serif SC', serif" }}>
              你的心声只有你自己知道
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
