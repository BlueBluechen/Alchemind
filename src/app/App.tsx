import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { generatePillName } from '@/services/aiService';
import { MainInputScreen } from '@/app/components/MainInputScreen';
import { VoiceRecordingScreen } from '@/app/components/VoiceRecordingScreen';
import { TextInputCompleteScreen } from '@/app/components/TextInputCompleteScreen';
import { AlchemyAnalysisScreen } from '@/app/components/AlchemyAnalysisScreen';
import { EmotionChartScreen } from '@/app/components/EmotionChartScreen';
import { WishTreeScreen } from '@/app/components/WishTreeScreen';
import { TalismanGeneratorScreen } from '@/app/components/TalismanGeneratorScreen';
import { ContinueAlchemyScreen } from '@/app/components/ContinueAlchemyScreen';
import { TodayPillScreen } from '@/app/components/TodayPillScreen';
import { PillWallScreen } from '@/app/components/PillWallScreen';
import { EmotionLibraryScreen } from '@/app/components/EmotionLibraryScreen';

type Screen = 
  | 'mainInput'           // Frame0 - 主输入界面（既可打字也可录音）
  | 'voiceRecording'      // Frame1 - 语音录音界面
  | 'textInputComplete'   // Frame2 - 文字输入完成
  | 'analysis'            // Frame3 - 情绪解析中
  | 'emotionChart'        // Frame4 - 情绪柱状图
  | 'wishTree'            // Frame5 - 许愿树
  | 'talismanGenerator'   // Frame6 - 生成符纸
  | 'continueAlchemy'     // Frame7 - 炼丹中（带符纸）
  | 'todayPill'           // Frame8 - 今日丹药
  | 'pillWall'            // Frame9 - 丹药对比墙
  | 'library';            // 丹药库

interface Emotion {
  name: string;
  value: number;
  color: string;
}

interface PillData {
  name: string;
  date: string;
  color: string;
  gradientColors: string[];
  type: 'positive' | 'negative';
  glowColor: string;
}

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<Screen>('mainInput');
  const [emotions, setEmotions] = useState<Emotion[]>([]);
  const [inputText, setInputText] = useState('');
  const [talismanKeywords, setTalismanKeywords] = useState<string[]>([]);
  const [currentPill, setCurrentPill] = useState<PillData | null>(null);
  const [pillCollection, setPillCollection] = useState<PillData[]>([]);

  // 初始化：自动创建匿名账户
  useEffect(() => {
    const initializeAnonymousUser = async () => {
      try {
        // 先检查是否已有会话
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          // 已有会话，直接使用
          setUser(session.user);
          setIsLoading(false);
        } else {
          // 没有会话，创建匿名账户
          const { data, error } = await supabase.auth.signInAnonymously();
          
          if (error) {
            console.error('Failed to create anonymous user:', error);
            setIsLoading(false);
            return;
          }

          if (data.user) {
            setUser(data.user);
            
            // 记录登录日志
            try {
              await supabase.from('login_logs').insert({
                user_id: data.user.id,
              });
            } catch (logError) {
              console.error('Failed to log login:', logError);
            }
          }
        }
      } catch (err) {
        console.error('Error initializing anonymous user:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAnonymousUser();

    // 监听认证状态变化
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);


  // 如果正在加载，显示加载状态
  if (isLoading) {
    return (
      <div className="min-h-screen w-full max-w-full flex items-center justify-center bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560]">
        <div className="text-white text-lg" style={{ fontFamily: "'Noto Serif SC', serif" }}>
          加载中...
        </div>
      </div>
    );
  }

  // Generate pill data based on emotions and blessings
  const generatePillData = (emotions: Emotion[], keywords: string[]): PillData => {
    const now = new Date();
    const date = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    
    // Determine if positive or negative based on emotions and keywords
    const hasPositiveKeywords = keywords.length > 0;
    const dominantEmotion = emotions[0];
    
    // Color palettes
    const positiveColors = [
      { name: '平静丹', gradients: ['#7cb8e8', '#a8d8ff', '#d0ebff'], glow: '#7cb8e8' },
      { name: '勇气丹', gradients: ['#f4a261', '#ffb380', '#ffd4a3'], glow: '#f4a261' },
      { name: '希望丹', gradients: ['#e9c46a', '#f5d88a', '#ffe4b0'], glow: '#e9c46a' },
      { name: '喜悦丹', gradients: ['#ff8c94', '#ffadb5', '#ffc7cd'], glow: '#ff8c94' },
      { name: '感恩丹', gradients: ['#f9a825', '#ffbd4a', '#ffd470'], glow: '#f9a825' },
    ];
    
    const negativeColors = [
      { name: '焦虑丹', gradients: ['#4a6fa5', '#6b8fc9', '#8badde'], glow: '#4a6fa5' },
      { name: '自责丹', gradients: ['#5b8fa3', '#7dadc4', '#a0c5d9'], glow: '#5b8fa3' },
      { name: '害怕丹', gradients: ['#6b7fa8', '#8a9cc4', '#a9b9db'], glow: '#6b7fa8' },
    ];
    
    let pillInfo;
    if (hasPositiveKeywords) {
      // With blessings, more likely to be positive
      pillInfo = positiveColors[Math.floor(Math.random() * positiveColors.length)];
    } else {
      // Without blessings, based on emotion
      pillInfo = Math.random() > 0.5 
        ? positiveColors[Math.floor(Math.random() * positiveColors.length)]
        : negativeColors[Math.floor(Math.random() * negativeColors.length)];
    }
    
    return {
      name: pillInfo.name,
      date,
      color: pillInfo.gradients[0],
      gradientColors: pillInfo.gradients,
      type: pillInfo.name.includes('焦虑') || pillInfo.name.includes('自责') || pillInfo.name.includes('害怕') ? 'negative' : 'positive',
      glowColor: pillInfo.glow
    };
  };

  // Frame0 -> Frame1 (语音录音)
  const handleStartVoiceRecording = () => {
    setCurrentScreen('voiceRecording');
  };

  // Frame0 -> Frame2 (文字输入完成)
  const handleSubmitText = (text: string) => {
    setInputText(text);
    setCurrentScreen('textInputComplete');
  };

  // Frame0 -> Library
  const handleViewLibrary = () => {
    setCurrentScreen('library');
  };

  // Frame1 -> Frame2
  const handleVoiceRecordingComplete = (transcript: string) => {
    setInputText(transcript);
    setCurrentScreen('textInputComplete');
  };

  const handleCancelVoiceRecording = () => {
    setCurrentScreen('mainInput');
  };

  // Frame2 -> Frame3
  const handleSubmitTextComplete = () => {
    setCurrentScreen('analysis');
  };

  // Frame3 -> Frame4
  const handleAnalysisComplete = (analyzedEmotions: Emotion[]) => {
    setEmotions(analyzedEmotions);
    setCurrentScreen('emotionChart');
  };

  // Frame4 -> Frame5 (加料修炼直接跳转到许愿树)
  const handleAddMoreEmotions = () => {
    setCurrentScreen('wishTree');
  };

  // Frame5 -> Frame6
  const handleCreateTalisman = () => {
    setCurrentScreen('talismanGenerator');
  };

  const handleBackFromWishTree = () => {
    setCurrentScreen('emotionChart');
  };

  // Frame6 -> Frame7
  const handleTalismanGenerated = (keywords: string[]) => {
    setTalismanKeywords(keywords);
    setCurrentScreen('continueAlchemy');
  };

  const handleBackFromTalisman = () => {
    setCurrentScreen('wishTree');
  };

  // Frame7 -> Frame8
  const handleContinueAlchemy = async () => {
    try {
      // 将 emotions 转换为 AI 服务需要的格式
      const emotionValues = {
        焦虑: emotions.find(e => e.name === '焦虑')?.value || 0,
        自责: emotions.find(e => e.name === '自责')?.value || 0,
        忧愁: emotions.find(e => e.name === '忧愁')?.value || 0,
      };

      // 调用 DeepSeek API 生成丹药名字
      const pillName = await generatePillName(emotionValues, talismanKeywords);

      // Generate pill data with AI-generated name
      const basePillData = generatePillData(emotions, talismanKeywords);
      
      // 使用 AI 生成的名字替换原有名字
      const newPill: PillData = {
        ...basePillData,
        name: pillName,
      };

      setCurrentPill(newPill);
      setPillCollection(prev => [newPill, ...prev]);
      setCurrentScreen('todayPill');
    } catch (error: any) {
      console.error('Failed to generate pill name:', error);
      // 如果生成失败，使用原有的逻辑
      const newPill = generatePillData(emotions, talismanKeywords);
      setCurrentPill(newPill);
      setPillCollection(prev => [newPill, ...prev]);
      setCurrentScreen('todayPill');
    }
  };

  const handleBackFromContinueAlchemy = () => {
    setCurrentScreen('talismanGenerator');
  };

  // Frame8 -> Frame9
  const handleViewPillWall = () => {
    setCurrentScreen('pillWall');
  };

  const handleBackFromTodayPill = () => {
    setCurrentScreen('continueAlchemy');
  };

  // Frame9 -> Frame0
  const handleBackFromPillWall = () => {
    setCurrentScreen('todayPill');
  };

  const handleRestartFromPillWall = () => {
    setCurrentScreen('mainInput');
  };

  // Library -> Frame0
  const handleBackFromLibrary = () => {
    setCurrentScreen('mainInput');
  };

  return (
    <div className="relative min-h-screen w-full max-w-full">
      {currentScreen === 'mainInput' && (
        <MainInputScreen
          onSubmitText={handleSubmitText}
          onStartVoiceRecording={handleStartVoiceRecording}
          onViewLibrary={handleViewLibrary}
        />
      )}
      {currentScreen === 'voiceRecording' && (
        <VoiceRecordingScreen
          onComplete={handleVoiceRecordingComplete}
          onCancel={handleCancelVoiceRecording}
        />
      )}
      {currentScreen === 'textInputComplete' && (
        <TextInputCompleteScreen
          text={inputText}
          onSubmit={handleSubmitTextComplete}
          onBack={() => setCurrentScreen('mainInput')}
        />
      )}
      {currentScreen === 'analysis' && (
        <AlchemyAnalysisScreen
          userInput={inputText}
          onComplete={handleAnalysisComplete}
        />
      )}
      {currentScreen === 'emotionChart' && (
        <EmotionChartScreen
          emotions={emotions}
          onAddMore={handleAddMoreEmotions}
          onBack={() => setCurrentScreen('analysis')}
        />
      )}
      {currentScreen === 'wishTree' && (
        <WishTreeScreen
          onCreateTalisman={handleCreateTalisman}
          onBack={handleBackFromWishTree}
        />
      )}
      {currentScreen === 'talismanGenerator' && (
        <TalismanGeneratorScreen
          onGenerated={handleTalismanGenerated}
          onBack={handleBackFromTalisman}
        />
      )}
      {currentScreen === 'continueAlchemy' && (
        <ContinueAlchemyScreen
          talismanKeywords={talismanKeywords}
          onContinue={handleContinueAlchemy}
          onBack={handleBackFromContinueAlchemy}
        />
      )}
      {currentScreen === 'todayPill' && currentPill && (
        <TodayPillScreen
          pillData={currentPill}
          onViewPillWall={handleViewPillWall}
          onBack={handleBackFromTodayPill}
        />
      )}
      {currentScreen === 'pillWall' && (
        <PillWallScreen
          pills={pillCollection}
          onBack={handleBackFromPillWall}
          onRestart={handleRestartFromPillWall}
        />
      )}
      {currentScreen === 'library' && (
        <EmotionLibraryScreen
          onBack={handleBackFromLibrary}
        />
      )}
    </div>
  );
}