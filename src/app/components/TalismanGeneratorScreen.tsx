import { ArrowLeft, Send } from 'lucide-react';
import { useState, useEffect } from 'react';
import { extractKeywordFromBlessing } from '@/services/aiService';

interface TalismanGeneratorScreenProps {
  onGenerated: (keywords: string[]) => void;
  onBack: () => void;
}

export function TalismanGeneratorScreen({ onGenerated, onBack }: TalismanGeneratorScreenProps) {
  const [blessing, setBlessing] = useState('');
  const [keywords, setKeywords] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);

  // 可能的关键词列表
  const possibleKeywords = ['平静', '勇气', '希望', '坚持', '感恩', '智慧', '温柔', '自信', '接纳', '喜悦', '健康', '成功', '幸福'];
  
  // 根据文本长度决定提取的关键词数量
  const numKeywords = Math.min(3, Math.max(1, Math.floor(blessing.length / 10)));

  // Extract keywords from blessing text using DeepSeek API
  useEffect(() => {
    if (blessing.trim()) {
      setIsExtracting(true);
      
      // 调用 DeepSeek API 提取关键词
      const extractKeywords = async () => {
        try {
          // 提取一个关键词的索引
          const keywordIndex = await extractKeywordFromBlessing(blessing, possibleKeywords);
          
          // 根据返回的索引，从 possibleKeywords 中选择关键词
          // 使用提取的关键词作为第一个，然后从列表中补充其他关键词
          const extracted: string[] = [];
          
          // 添加提取的关键词
          extracted.push(possibleKeywords[keywordIndex]);
          
          // 如果还需要更多关键词，从列表中补充（跳过已选的关键词）
          if (numKeywords > 1) {
            let addedCount = 1;
            for (let i = 0; i < possibleKeywords.length && addedCount < numKeywords; i++) {
              if (i !== keywordIndex && !extracted.includes(possibleKeywords[i])) {
                extracted.push(possibleKeywords[i]);
                addedCount++;
              }
            }
          }
          
          setKeywords(extracted);
        } catch (error: any) {
          console.error('Failed to extract keyword:', error);
          // 如果提取失败，使用默认逻辑
          const extracted = possibleKeywords.slice(0, numKeywords);
          setKeywords(extracted);
        } finally {
          setIsExtracting(false);
        }
      };

      // 延迟执行，避免用户输入时频繁调用 API
      const timer = setTimeout(() => {
        extractKeywords();
      }, 800);

      return () => clearTimeout(timer);
    } else {
      setKeywords([]);
      setIsExtracting(false);
    }
  }, [blessing]);

  const handleSubmit = () => {
    if (blessing.trim() && keywords.length > 0) {
      setIsProcessing(true);
      // Simulate processing
      setTimeout(() => {
        onGenerated(keywords);
      }, 800);
    }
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
        <div className="flex-1 px-4 sm:px-6 pb-8 flex flex-col items-center justify-center">
          <div className="w-full max-w-md">
            {/* Talisman with extracted keywords - shown above */}
            <div className="mb-12 sm:mb-16">
              <div className="relative">
                {/* Talisman paper */}
                <div 
                  className="relative mx-auto w-48 sm:w-56 h-64 sm:h-72 bg-gradient-to-br from-[#f5e8d0] to-[#e8d4b0] rounded-lg shadow-2xl border-2 border-[#c9a461]/50"
                  style={{
                    boxShadow: '0 10px 40px rgba(201, 164, 97, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.1)',
                    animation: keywords.length > 0 ? 'glow-talisman 2s ease-in-out infinite' : 'none'
                  }}
                >
                  {/* Decorative corners */}
                  <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#c9a461]" />
                  <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#c9a461]" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#c9a461]" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#c9a461]" />

                  {/* Top hole for hanging */}
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#c9a461]/50 rounded-full border-2 border-[#c9a461]" />

                  {/* Keywords display */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 space-y-4">
                    {isExtracting ? (
                      <div className="flex flex-col items-center space-y-2">
                        <div className="w-24 h-px bg-[#c9a461]/40 animate-pulse" />
                        <div className="w-20 h-px bg-[#c9a461]/30 animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <div className="w-24 h-px bg-[#c9a461]/40 animate-pulse" style={{ animationDelay: '0.4s' }} />
                        <p 
                          className="text-[#c9a461]/60 text-center mt-4"
                          style={{ 
                            fontFamily: "'Noto Serif SC', serif",
                            fontSize: 'clamp(0.8rem, 2vw, 1rem)'
                          }}
                        >
                          正在提炼关键词...
                        </p>
                      </div>
                    ) : keywords.length > 0 ? (
                      keywords.map((keyword, index) => (
                        <div
                          key={index}
                          style={{
                            animation: `fade-in ${0.5 + index * 0.2}s ease-out backwards`
                          }}
                        >
                          <p 
                            className="text-black/80 text-center"
                            style={{ 
                              fontFamily: "'Ma Shan Zheng', cursive",
                              fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                              letterSpacing: '0.2em',
                              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}
                          >
                            {keyword}
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center space-y-2">
                        <div className="w-24 h-px bg-[#c9a461]/20" />
                        <div className="w-20 h-px bg-[#c9a461]/20" />
                        <div className="w-24 h-px bg-[#c9a461]/20" />
                        <p 
                          className="text-[#c9a461]/40 text-center mt-4"
                          style={{ 
                            fontFamily: "'Noto Serif SC', serif",
                            fontSize: 'clamp(0.8rem, 2vw, 1rem)'
                          }}
                        >
                          输入祝福后<br/>将提取关键词
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Subtle texture overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/5 pointer-events-none rounded-lg" />
                </div>

                {/* Hanging string */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-px h-8 bg-[#c9a461]/40" />
              </div>
            </div>

            {/* Input area at bottom */}
            <div className="space-y-6">
              <p 
                className="text-center text-white/70 text-sm sm:text-base"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              >
                写下对自己的祝福，让它化作修行的力量
              </p>

              {/* Text input */}
              <div className="relative">
                <textarea
                  value={blessing}
                  onChange={(e) => setBlessing(e.target.value)}
                  placeholder="输入对自己的祝福"
                  rows={4}
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-white/25 to-white/15 backdrop-blur-xl rounded-2xl border border-white/30 text-white placeholder:text-white/40 outline-none resize-none text-sm sm:text-base"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                />
              </div>

              {/* Submit button */}
              <button
                onClick={handleSubmit}
                disabled={!blessing.trim() || keywords.length === 0 || isProcessing}
                className="group relative w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {/* Outer glow */}
                <div className="absolute inset-0 -m-2 bg-gradient-to-r from-[#c9a461]/40 to-[#dfc85f]/40 rounded-full blur-xl group-hover:from-[#c9a461]/60 group-hover:to-[#dfc85f]/60 transition-all group-disabled:blur-md" />
                
                {/* Button */}
                <div className="relative bg-gradient-to-r from-[#c9a461]/30 to-[#dfc85f]/30 backdrop-blur-xl rounded-full py-3 sm:py-4 px-8 border border-[#dfc85f]/50 shadow-2xl group-hover:border-[#dfc85f]/70 transition-all flex items-center justify-center gap-2">
                  <span 
                    className="text-white text-center"
                    style={{ 
                      fontFamily: "'Noto Serif SC', serif",
                      fontSize: 'clamp(1rem, 3vw, 1.3rem)'
                    }}
                  >
                    {isProcessing ? '生成中...' : '确认祝福'}
                  </span>
                  {!isProcessing && <Send className="w-4 h-4 sm:w-5 sm:h-5" />}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer quote */}
        <div className="pb-6 sm:pb-8 px-4 text-center">
          <p 
            className="text-white/50 text-xs sm:text-sm italic"
            style={{ fontFamily: "'Noto Serif SC', serif" }}
          >
            "祝福自己，是修行的第一步"
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes glow-talisman {
          0%, 100% {
            box-shadow: 0 10px 40px rgba(201, 164, 97, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.1);
          }
          50% {
            box-shadow: 0 10px 50px rgba(201, 164, 97, 0.6), inset 0 0 40px rgba(255, 255, 255, 0.2);
          }
        }
      `}</style>
    </div>
  );
}
