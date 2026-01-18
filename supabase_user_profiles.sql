-- ============================================
-- 用户资料表 (user_profiles) 设置
-- 在 Supabase Dashboard > SQL Editor 中运行此脚本
-- ============================================

-- 1. 创建用户资料表，用于存储用户名等额外信息
-- 注意：邮箱和密码存储在 auth.users 表中（Supabase 自动管理）
-- 用户名存储在 user_profiles 表中
create table if not exists public.user_profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  email text references auth.users(email),
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- 2. 开启 RLS (行级安全策略)
alter table public.user_profiles enable row level security;

-- 3. 设置权限：允许用户查看和更新自己的资料
-- 注意：如果策略已存在，需要先删除再创建
-- 先删除可能存在的策略
drop policy if exists "Users view own profile" on public.user_profiles;
drop policy if exists "Users insert own profile" on public.user_profiles;
drop policy if exists "Users update own profile" on public.user_profiles;

-- 创建策略
create policy "Users view own profile" on public.user_profiles 
  for select 
  using (auth.uid() = id);

create policy "Users insert own profile" on public.user_profiles 
  for insert 
  with check (auth.uid() = id);

create policy "Users update own profile" on public.user_profiles 
  for update 
  using (auth.uid() = id);

-- 4. 可选：创建触发器（如果希望自动创建 user_profiles 记录）
-- 注意：如果使用触发器，前端代码会先检查记录是否存在再更新
-- 如果不想使用触发器，可以删除这部分，完全由前端控制
-- 
-- create or replace function public.handle_new_user()
-- returns trigger as $$
-- begin
--   -- 只在记录不存在时创建
--   insert into public.user_profiles (id, email)
--   values (new.id, new.email)
--   on conflict (id) do nothing;
--   return new;
-- end;
-- $$ language plpgsql security definer;
-- 
-- drop trigger if exists on_auth_user_created on auth.users;
-- create trigger on_auth_user_created
--   after insert on auth.users
--   for each row execute procedure public.handle_new_user();

-- ============================================
-- 验证：检查表是否创建成功
-- ============================================
-- 可以运行以下查询来验证：
-- select table_name from information_schema.tables where table_schema = 'public' and table_name = 'user_profiles';
-- select * from pg_policies where tablename = 'user_profiles';

-- ============================================
-- 重要说明
-- ============================================
-- 1. 邮箱和密码存储在 auth.users 表中（Supabase 自动管理）
-- 2. 用户名存储在 user_profiles 表中
-- 3. 注册时，需要先在 auth.users 中创建账户（通过 signUp），然后在 user_profiles 中插入用户名
-- 4. 登录时，可以从 user_profiles 表中查询用户名进行显示
