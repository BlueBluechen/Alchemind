-- ============================================
-- Supabase 测试查询脚本
-- 在 Supabase Dashboard > SQL Editor 中运行这些查询来测试数据
-- ============================================

-- 1. 查看所有匿名用户
SELECT 
  id,
  email,
  is_anonymous,
  created_at,
  last_sign_in_at
FROM auth.users
WHERE is_anonymous = true
ORDER BY created_at DESC
LIMIT 10;

-- 2. 查看所有用户（包括匿名用户）
SELECT 
  id,
  email,
  is_anonymous,
  created_at,
  last_sign_in_at
FROM auth.users
ORDER BY created_at DESC
LIMIT 20;

-- 3. 查看登录日志表
SELECT 
  id,
  user_id,
  created_at
FROM public.login_logs
ORDER BY created_at DESC
LIMIT 20;

-- 4. 查看用户资料表（如果有）
SELECT 
  id,
  username,
  email,
  created_at
FROM public.user_profiles
ORDER BY created_at DESC
LIMIT 20;

-- 5. 查看修仙日报表
SELECT 
  id,
  user_id,
  content,
  stats_snapshot,
  created_at
FROM public.reports
ORDER BY created_at DESC
LIMIT 10;

-- 6. 统计每个用户的登录次数
SELECT 
  user_id,
  COUNT(*) as login_count,
  MIN(created_at) as first_login,
  MAX(created_at) as last_login
FROM public.login_logs
GROUP BY user_id
ORDER BY login_count DESC;

-- 7. 查看最近创建的匿名用户及其登录记录
SELECT 
  u.id as user_id,
  u.is_anonymous,
  u.created_at as user_created_at,
  COUNT(l.id) as login_count
FROM auth.users u
LEFT JOIN public.login_logs l ON u.id = l.user_id
WHERE u.is_anonymous = true
GROUP BY u.id, u.is_anonymous, u.created_at
ORDER BY u.created_at DESC
LIMIT 10;

-- 8. 查看特定用户的完整信息（替换 YOUR_USER_ID）
-- SELECT 
--   u.id,
--   u.email,
--   u.is_anonymous,
--   u.created_at as user_created,
--   COUNT(DISTINCT l.id) as total_logins,
--   COUNT(DISTINCT r.id) as total_reports
-- FROM auth.users u
-- LEFT JOIN public.login_logs l ON u.id = l.user_id
-- LEFT JOIN public.reports r ON u.id = r.user_id
-- WHERE u.id = 'YOUR_USER_ID_HERE'
-- GROUP BY u.id, u.email, u.is_anonymous, u.created_at;

-- 9. 检查表是否存在
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('login_logs', 'reports', 'user_profiles')
ORDER BY table_name;

-- 10. 检查 RLS 策略
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN ('login_logs', 'reports', 'user_profiles')
ORDER BY tablename, policyname;
