import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onGuestMode: () => void;
}

export function LoginScreen({ onLoginSuccess, onGuestMode }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // 使用 Supabase 进行登录
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (signInError) {
        // 将错误信息翻译为中文，并提供更友好的提示
        let errorMessage = signInError.message;
        if (errorMessage.includes('Invalid login credentials')) {
          errorMessage = '邮箱或密码错误。如果您还没有账户，请先注册。';
        } else if (errorMessage.includes('Email not confirmed')) {
          errorMessage = '请先验证您的邮箱地址。';
        } else {
          errorMessage = errorMessage || '登录失败，请检查邮箱和密码';
        }
        setError(errorMessage);
        setIsLoading(false);
        return;
      }

      // 登录成功，记录登录日志
      if (data.user) {
        try {
          await supabase.from('login_logs').insert({
            user_id: data.user.id,
          });
        } catch (logError) {
          // 记录日志失败不影响登录流程，只打印错误
          console.error('Failed to log login:', logError);
        }
      }

      // 登录成功，调用回调函数
      onLoginSuccess();
    } catch (err) {
      setError('登录时发生错误，请稍后重试');
      console.error('Login error:', err);
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // 验证用户名
    if (!username.trim()) {
      setError('请输入用户名');
      setIsLoading(false);
      return;
    }

    try {
      // 使用 Supabase 进行注册
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
      });

      if (signUpError) {
        let errorMessage = signUpError.message;
        if (errorMessage.includes('already registered')) {
          errorMessage = '该邮箱已被注册，请直接登录。';
        } else if (errorMessage.includes('password')) {
          errorMessage = '密码至少需要 6 个字符。';
        } else {
          errorMessage = errorMessage || '注册失败，请重试';
        }
        setError(errorMessage);
        setIsLoading(false);
        return;
      }

      // 注册成功，保存用户名到 user_profiles 表
      if (data.user) {
        try {
          // 先检查记录是否存在（可能由触发器创建）
          const { data: existingProfile } = await supabase
            .from('user_profiles')
            .select('id')
            .eq('id', data.user.id)
            .single();

          let profileError;
          if (existingProfile) {
            // 如果记录已存在，更新用户名
            const { error: updateError } = await supabase
              .from('user_profiles')
              .update({
                username: username.trim(),
                email: email.trim(),
              })
              .eq('id', data.user.id);

            profileError = updateError;
          } else {
            // 如果记录不存在，插入新记录
            const { error: insertError } = await supabase
              .from('user_profiles')
              .insert({
                id: data.user.id,
                username: username.trim(),
                email: email.trim(),
              });

            profileError = insertError;
          }

          if (profileError) {
            console.error('Failed to save username:', profileError);
            // 显示更详细的错误信息
            let errorMsg = '用户名保存失败：';
            if (profileError.message.includes('duplicate') || profileError.message.includes('unique')) {
              errorMsg += '用户名已被使用，请选择其他用户名。';
            } else if (profileError.message.includes('violates row-level security')) {
              errorMsg += '权限不足。请检查数据库权限设置。';
            } else {
              errorMsg += profileError.message || '未知错误';
            }
            setError(errorMsg);
            setIsLoading(false);
            return;
          }
        } catch (profileErr: any) {
          console.error('Profile save error:', profileErr);
          setError(`保存用户名时出错：${profileErr.message || '未知错误'}`);
          setIsLoading(false);
          return;
        }

        // 注册成功后自动登录（如果不需要邮箱验证）
        try {
          const { error: signInError } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: password,
          });

          if (!signInError && data.user) {
            // 登录成功，记录登录日志
            try {
              await supabase.from('login_logs').insert({
                user_id: data.user.id,
              });
            } catch (logError) {
              console.error('Failed to log login:', logError);
            }
            onLoginSuccess();
          } else {
            setError('注册成功！请检查您的邮箱以验证账户（如果需要）。');
            setIsLoading(false);
          }
        } catch (err) {
          // 如果自动登录失败，提示用户手动登录
          console.error('Auto login after signup failed:', err);
          setError('注册成功！请检查您的邮箱以验证账户（如果需要）。');
          setIsLoading(false);
        }
      }
    } catch (err) {
      setError('注册时发生错误，请稍后重试');
      console.error('Register error:', err);
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#1a1530] via-[#2a2745] to-[#3d3560] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#7c9fd9] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4a5d9] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#c9a461] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Mystical pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 50 Q 30 40, 40 50 T 60 50 Q 70 60, 80 50' stroke='%23ffffff' stroke-width='2' fill='none' opacity='0.5'/%3E%3Cpath d='M50 20 Q 40 30, 50 40 T 50 60 Q 60 70, 50 80' stroke='%23ffffff' stroke-width='2' fill='none' opacity='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 200px',
      }} />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/60 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
        {/* Login Form - 作为第一页的主要内容 */}
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
          {/* 简化的标题 */}
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h1 
              className="mb-2 sm:mb-3 text-white"
              style={{ 
                fontFamily: "'Ma Shan Zheng', cursive",
                fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                lineHeight: '1.2',
                letterSpacing: '0.1em',
                textShadow: '0 0 30px rgba(124, 159, 217, 0.8)'
              }}
            >
              赛博修仙馆
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/70" style={{ fontFamily: "'Noto Serif SC', serif" }}>
              登录以开始你的修炼之旅
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4 sm:space-y-5 md:space-y-6">
          {/* Error message */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm backdrop-blur-sm">
              {error}
            </div>
          )}

          {/* Username input (only for registration) */}
          {isRegistering && (
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="用户名"
                required={isRegistering}
                disabled={isLoading}
                className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 bg-white/10 backdrop-blur-xl rounded-full border border-white/30 text-white placeholder:text-white/50 outline-none focus:border-white/50 focus:ring-2 focus:ring-white/20 transition-all text-sm sm:text-base md:text-lg"
                style={{ fontFamily: "'Noto Serif SC', serif" }}
              />
            </div>
          )}

          {/* Email input */}
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="邮箱"
              required
              disabled={isLoading}
              className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 bg-white/10 backdrop-blur-xl rounded-full border border-white/30 text-white placeholder:text-white/50 outline-none focus:border-white/50 focus:ring-2 focus:ring-white/20 transition-all text-sm sm:text-base md:text-lg"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            />
          </div>

          {/* Password input */}
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="密码"
              required
              disabled={isLoading}
              className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 bg-white/10 backdrop-blur-xl rounded-full border border-white/30 text-white placeholder:text-white/50 outline-none focus:border-white/50 focus:ring-2 focus:ring-white/20 transition-all text-sm sm:text-base md:text-lg"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="group relative w-full px-6 sm:px-10 md:px-12 lg:px-16 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-[#7c9fd9] via-[#9b7ebd] to-[#d4a5d9] text-white rounded-full shadow-2xl hover:shadow-[0_0_40px_rgba(124,159,217,0.6)] transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 whitespace-nowrap text-sm sm:text-base md:text-lg" style={{ fontFamily: "'Noto Serif SC', serif" }}>
              {isLoading ? (
                <>
                  <span className="animate-spin">⏳</span>
                  {isRegistering ? '注册中...' : '登录中...'}
                </>
              ) : (
                <>
                  {isRegistering ? '注册并开始修炼' : '开始修炼'}
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
                </>
              )}
            </span>
            
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#7c9fd9] to-[#d4a5d9] rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
          </button>

          {/* 切换登录/注册 */}
          <div className="text-center mt-4 sm:mt-5 md:mt-6">
            <button
              type="button"
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError(null);
              }}
              className="text-white/70 hover:text-white text-sm sm:text-base md:text-lg underline transition-colors"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              {isRegistering ? '已有账户？直接登录' : '还没有账户？立即注册'}
            </button>
          </div>

          {/* 游客模式按钮 */}
          <div className="text-center mt-6 sm:mt-8 md:mt-10 pt-6 sm:pt-8 border-t border-white/20">
            <button
              type="button"
              onClick={onGuestMode}
              className="text-white/80 hover:text-white text-sm sm:text-base md:text-lg transition-colors"
              style={{ fontFamily: "'Noto Serif SC', serif" }}
            >
              或者
              <span className="ml-2 text-[#c9a461] hover:text-[#e9c46a] underline font-medium">
                游客模式，直接开始
              </span>
            </button>
          </div>
          </form>
        </div>
      </div>
    </div>
  );
}
