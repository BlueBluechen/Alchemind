# Supabase 匿名登录配置指南

## 1. 在 Supabase Dashboard 中启用匿名登录

1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择你的项目
3. 进入 **Authentication** → **Settings** → **General Configuration**
4. 找到 **"Enable anonymous sign-ins"** 选项
5. 将其**开启（Toggle ON）**
6. 保存设置

## 2. 取消邮箱验证（可选）

如果你之前启用了邮箱验证，可以关闭它：

1. 进入 **Authentication** → **Settings** → **Email Auth**
2. 找到 **"Confirm email"** 选项
3. 将其**关闭（Toggle OFF）**
4. 保存设置

## 3. 数据库 RLS 策略（已支持匿名用户）

当前的表结构已经支持匿名用户，因为：
- 匿名用户具有 `authenticated` 角色
- RLS 策略使用 `auth.uid() = user_id` 来检查权限
- 匿名用户也可以满足这些策略条件

如果你想区分匿名用户和永久用户，可以在 RLS 策略中使用：

```sql
-- 检查是否是匿名用户
create policy "Authenticated users can insert" on public.reports
  for insert
  to authenticated
  with check (auth.uid() = user_id);
```

匿名用户的 JWT 中包含 `is_anonymous: true` 字段，可以用来区分。

## 4. 工作原理

- 用户访问页面时，应用会自动调用 `supabase.auth.signInAnonymously()`
- Supabase 会创建一个匿名账户（没有邮箱和密码）
- 每个浏览器会话会有一个唯一的用户 ID
- 用户数据通过 session 和 user_id 区分

## 5. 注意事项

- 匿名用户如果清除浏览器数据或使用新设备，会创建新的账户
- 匿名用户无法恢复账户（除非后续关联邮箱/密码）
- 匿名用户会被存储在 `auth.users` 表中，`is_anonymous` 字段为 `true`
- 建议定期清理长期未使用的匿名用户

## 6. 清理匿名用户（可选）

如果需要清理旧的匿名用户，可以运行以下 SQL：

```sql
-- 删除 30 天前创建的匿名用户
DELETE FROM auth.users
WHERE is_anonymous = true
  AND created_at < now() - interval '30 days';
```
