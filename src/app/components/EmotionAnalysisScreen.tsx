import { Loader2, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { analyzeEmotions } from '@/services/aiService';

interface EmotionAnalysisScreenProps {
  userInput: string; // 用户输入的感受文本
  onComplete: (emotions: Array<{ name: string; value: number; color: string }>) => void;
}

export function EmotionAnalysisScreen({ userInput, onComplete }: EmotionAnalysisScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 开始分析情绪
    const performAnalysis = async () => {
      try {
        setIsAnalyzing(true);
        setError(null);

        // 调用 DeepSeek API 分析情绪
        const result = await analyzeEmotions(userInput);

        // 模拟进度条动画
        const progressInterval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 100) {
              clearInterval(progressInterval);
              // 分析完成，返回结果
              setTimeout(() => {
                onComplete([
                  { name: '焦虑', value: result.焦虑, color: '#9b7ebd' },
                  { name: '自责', value: result.自责, color: '#d4a5b0' },
                  { name: '忧愁', value: result.忧愁, color: '#e8b4c8' },
                ]);
                setIsAnalyzing(false);
              }, 500);
              return 100;
            }
            return prev + 2;
          });
        }, 50);
      } catch (err: any) {
        console.error('Emotion analysis error:', err);
        setError(err.message || '情绪分析失败，请重试');
        setIsAnalyzing(false);
        // 发生错误时返回默认值
        setTimeout(() => {
          onComplete([
            { name: '焦虑', value: 0, color: '#9b7ebd' },
            { name: '自责', value: 0, color: '#d4a5b0' },
            { name: '忧愁', value: 0, color: '#e8b4c8' },
          ]);
        }, 2000);
      }
    };

    performAnalysis();
  }, [userInput, onComplete]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#fdf6f8] via-[#f5f0f8] to-[#f0f3f9] overflow-hidden flex items-center justify-center">
      {/* Background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#9b7ebd]/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        {/* Animated lotus */}
        <div className="relative mb-12">
          <div className="w-56 h-56 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#9b7ebd]/20 via-[#d4a5b0]/20 to-[#e8b4c8]/20 rounded-full blur-3xl animate-pulse" />
            
            <svg className="w-40 h-40 relative z-10 animate-spin-slow" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="25" fill="url(#analyzeGradient1)">
                <animate attributeName="r" values="25;30;25" dur="2s" repeatCount="indefinite" />
              </circle>
              
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <ellipse
                  key={i}
                  cx="100"
                  cy="60"
                  rx="18"
                  ry="40"
                  fill={`url(#analyzeGradient${(i % 3) + 2})`}
                  opacity="0.85"
                  transform={`rotate(${angle} 100 100)`}
                >
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="rotate"
                    from={`${angle} 100 100`}
                    to={`${angle + 360} 100 100`}
                    dur="20s"
                    repeatCount="indefinite"
                  />
                </ellipse>
              ))}
              
              <defs>
                <linearGradient id="analyzeGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c9a461" />
                  <stop offset="100%" stopColor="#d4a5b0" />
                </linearGradient>
                <linearGradient id="analyzeGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9b7ebd" />
                  <stop offset="100%" stopColor="#c4b5d6" />
                </linearGradient>
                <linearGradient id="analyzeGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4a5b0" />
                  <stop offset="100%" stopColor="#f0d5dd" />
                </linearGradient>
                <linearGradient id="analyzeGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e8b4c8" />
                  <stop offset="100%" stopColor="#f0d5dd" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Orbiting sparkles */}
            <Sparkles className="absolute w-6 h-6 text-[#c9a461] animate-orbit" style={{ top: '10%', left: '50%' }} />
            <Sparkles className="absolute w-5 h-5 text-[#9b7ebd] animate-orbit-reverse" style={{ bottom: '10%', right: '50%' }} />
          </div>
        </div>

        <h2 
          className="mb-4 text-[#2d2637]"
          style={{ fontFamily: "'Noto Serif SC', serif", fontSize: '1.75rem' }}
        >
          {error ? '分析遇到问题' : '正在解析心境...'}
        </h2>
        
        <p className="text-[#8c7997] mb-8" style={{ fontFamily: "'Noto Serif SC', serif" }}>
          {error ? error : '让我们一起看清情绪的本质'}
        </p>

        {/* Progress bar */}
        <div className="max-w-xs mx-auto mb-6">
          <div className="h-2 bg-white/40 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full bg-gradient-to-r from-[#9b7ebd] via-[#d4a5b0] to-[#e8b4c8] transition-all duration-300 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-[#8c7997] mt-2" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            {progress}%
          </p>
        </div>

        {/* Loading indicators */}
        <div className="flex items-center justify-center gap-2 text-[#9b7ebd]">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            感知中...
          </span>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(80px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(80px) rotate(-360deg); }
        }
        @keyframes orbit-reverse {
          from { transform: rotate(0deg) translateX(80px) rotate(0deg); }
          to { transform: rotate(-360deg) translateX(80px) rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-orbit {
          animation: orbit 8s linear infinite;
        }
        .animate-orbit-reverse {
          animation: orbit-reverse 10s linear infinite;
        }
      `}</style>
    </div>
  );
}
