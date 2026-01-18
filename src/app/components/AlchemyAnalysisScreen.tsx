import { Loader2, Sparkles, Flame } from 'lucide-react';
import { useEffect, useState } from 'react';
import cauldronImage from 'figma:asset/liandanlupng.png';
import { analyzeEmotions } from '@/services/aiService';

interface AlchemyAnalysisScreenProps {
  userInput: string; // 保留 userInput 用于 API 分析
  onComplete: (emotions: Array<{ name: string; value: number; color: string }>) => void;
}

export function AlchemyAnalysisScreen({ userInput, onComplete }: AlchemyAnalysisScreenProps) {
  // 保留完整的状态管理逻辑
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'igniting' | 'refining' | 'condensing'>('igniting');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 保留 Code 1 的 API 调用与逻辑处理
    const performAnalysis = async () => {
      try {
        setError(null);

        // 调用 DeepSeek API 分析情绪
        const result = await analyzeEmotions(userInput);

        // 模拟进度条动画，同时显示分析结果
        const interval = setInterval(() => {
          setProgress((prev) => {
            if (prev < 33) {
              setStage('igniting');
            } else if (prev < 66) {
              setStage('refining');
            } else {
              setStage('condensing');
            }

            if (prev >= 100) {
              clearInterval(interval);
              // 分析完成，返回真实 API 结果
              setTimeout(() => {
                onComplete([
                  { name: '焦虑', value: result.焦虑, color: '#7c9fd9' },
                  { name: '自责', value: result.自责, color: '#d4a5d9' },
                  { name: '忧愁', value: result.忧愁, color: '#c9a461' },
                ]);
              }, 500);
              return 100;
            }
            return prev + 1.5;
          });
        }, 50);
      } catch (err: any) {
        console.error('Emotion analysis error:', err);
        setError(err.message || '情绪分析失败，请重试');
        // 发生错误时返回默认值
        setTimeout(() => {
          onComplete([
            { name: '焦虑', value: 0, color: '#7c9fd9' },
            { name: '自责', value: 0, color: '#d4a5d9' },
            { name: '忧愁', value: 0, color: '#c9a461' },
          ]);
        }, 2000);
      }
    };

    performAnalysis();
  }, [userInput, onComplete]);

  const getStageText = () => {
    switch (stage) {
      case 'igniting':
        return '点燃丹火...';
      case 'refining':
        return '炼化情绪...';
      case 'condensing':
        return '凝结成丹...';
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560] overflow-hidden flex items-center justify-center">
      {/* Animated mystical background */}
      <div className="absolute inset-0">
        {/* Large glowing orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#7c9fd9] rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#d4a5d9] rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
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

      <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-2xl">
        {/* Cauldron with flames */}
        <div className="relative mb-8 sm:mb-12">
          {/* Outer mystical ring */}
          <div className="absolute inset-0 -m-20">
            <div 
              className="absolute inset-0 rounded-full border-2 border-[#7c9fd9]/30"
              style={{
                animation: 'rotate 20s linear infinite',
              }}
            />
            <div 
              className="absolute inset-8 rounded-full border border-[#d4a5d9]/30"
              style={{
                animation: 'rotate 15s linear infinite reverse',
              }}
            />
          </div>

          {/* Energy beams */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-1 bg-gradient-to-t from-transparent via-[#7c9fd9]/50 to-transparent"
              style={{
                height: '200px',
                transform: `rotate(${i * 45}deg) translateY(-100px)`,
                transformOrigin: '0 100px',
                animation: `pulse-beam ${2 + i * 0.2}s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}

          {/* Pearl chain circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96">
            {[...Array(24)].map((_, i) => {
              const angle = (i * 360) / 24;
              const radius = 180;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              return (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white/60 rounded-full shadow-lg"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `translate(${x}px, ${y}px)`,
                    animation: `glow ${2}s ease-in-out infinite`,
                    animationDelay: `${i * 0.05}s`,
                  }}
                />
              );
            })}
          </div>

          {/* Cauldron container */}
          <div className="relative w-96 h-96 mx-auto flex items-center justify-center">
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#e8f4ff]/30 to-[#f5e8ff]/30 rounded-full blur-2xl animate-pulse" />
            
            {/* Flames beneath cauldron */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 flex items-end justify-center gap-2">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="relative"
                  style={{
                    animation: `flame ${0.5 + Math.random() * 0.5}s ease-in-out infinite`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <Flame 
                    className="w-8 h-8 text-[#ff9d5c]"
                    fill="currentColor"
                    style={{
                      filter: 'drop-shadow(0 0 10px rgba(255, 157, 92, 0.8))',
                    }}
                  />
                </div>
              ))}
            </div>
            
            {/* Cauldron image - 使用 Code 2 的资源路径 */}
            <img 
              src={cauldronImage}
              alt="炼丹炉"
              className="relative z-10 w-80 h-80 object-contain"
              style={{
                filter: `drop-shadow(0 0 30px rgba(124, 159, 217, ${0.5 + progress / 200}))`,
                animation: 'float 3s ease-in-out infinite',
              }}
            />

            {/* Mystical energy spirals */}
            {stage !== 'igniting' && (
              <>
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-full h-full"
                    style={{
                      animation: `spiral ${3 + i}s linear infinite`,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  >
                    <div 
                      className="absolute top-1/2 left-1/2 w-2 h-2 bg-[#7c9fd9] rounded-full blur-sm"
                      style={{
                        transform: 'translate(-50%, -50%)',
                      }}
                    />
                  </div>
                ))}
              </>
            )}

            {/* Sparkles */}
            {stage === 'condensing' && (
              <>
                {[...Array(12)].map((_, i) => (
                  <Sparkles
                    key={i}
                    className="absolute text-[#c9a461]"
                    style={{
                      width: '20px',
                      height: '20px',
                      top: `${30 + Math.random() * 40}%`,
                      left: `${30 + Math.random() * 40}%`,
                      animation: `twinkle-sparkle ${1 + Math.random()}s ease-in-out infinite`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </>
            )}
          </div>
        </div>

        {/* Stage indicator - 结合了 Code 1 的错误显示逻辑 */}
        <h2 
          className="mb-3 sm:mb-4 text-white whitespace-nowrap"
          style={{ 
            fontFamily: "'Ma Shan Zheng', cursive",
            fontSize: 'clamp(1.5rem, 5vw, 3rem)',
            textShadow: '0 0 20px rgba(124, 159, 217, 0.5)',
          }}
        >
          {error ? '炼化遇到问题' : getStageText()}
        </h2>
        
        <p className="text-white/70 mb-6 sm:mb-8 text-sm sm:text-base" style={{ fontFamily: "'Noto Serif SC', serif" }}>
          {error ? error : '丹火正旺，请耐心等待炼化完成'}
        </p>

        {/* Progress bar with Chinese style */}
        <div className="max-w-md mx-auto mb-4 sm:mb-6 px-4">
          <div className="relative h-2 sm:h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/20">
            {/* Animated gradient fill */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-[#7c9fd9] via-[#9b7ebd] to-[#d4a5d9] transition-all duration-300 ease-out"
              style={{ 
                width: `${progress}%`,
                boxShadow: `0 0 20px rgba(124, 159, 217, ${progress / 100})`,
              }}
            >
              {/* Moving shimmer effect */}
              <div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                style={{
                  animation: 'shimmer 2s ease-in-out infinite',
                }}
              />
            </div>
          </div>
          
          <div className="flex justify-between mt-3 text-sm">
            <span className="text-white/60" style={{ fontFamily: "'Noto Serif SC', serif" }}>
              {Math.round(progress)}%
            </span>
            <span className="text-white/60" style={{ fontFamily: "'Noto Serif SC', serif" }}>
              {stage === 'igniting' && '初火'}
              {stage === 'refining' && '炼化'}
              {stage === 'condensing' && '凝丹'}
            </span>
          </div>
        </div>

        {/* Loading spinner with text */}
        <div className="flex items-center justify-center gap-3 text-[#7c9fd9]">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            正在炼化中...
          </span>
        </div>
      </div>

      {/* Animation styles - 保持不变 */}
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
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-beam {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.6; }
        }
        @keyframes glow {
          0%, 100% { 
            opacity: 0.4; 
            transform: scale(1);
          }
          50% { 
            opacity: 1; 
            transform: scale(1.2);
          }
        }
        @keyframes flame {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.8; }
          50% { transform: translateY(-10px) scale(1.1); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes spiral {
          from { 
            transform: rotate(0deg) translateX(100px) rotate(0deg);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          to { 
            transform: rotate(360deg) translateX(100px) rotate(-360deg);
            opacity: 0;
          }
        }
        @keyframes twinkle-sparkle {
          0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
          50% { opacity: 1; transform: scale(1) rotate(180deg); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}