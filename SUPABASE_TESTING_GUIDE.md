# Supabase 测试指南

## 方法 1：使用 Supabase Dashboard 的 Table Editor（最简单）

### 查看登录日志
1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择你的项目
3. 左侧菜单 → **Table Editor**
4. 选择 `login_logs` 表
5. 查看所有记录，包括：
   - `id`: 日志 ID
   - `user_id`: 用户 ID（对应 auth.users 表的 id）
   - `created_at`: 登录时间

### 查看用户表
1. 进入 **Table Editor**
2. 选择 `auth.users` 表（在 Authentication 部分）
3. 查看用户记录，包括：
   - `id`: 用户 ID
   - `email`: 邮箱（匿名用户可能为空）
   - `is_anonymous`: 是否为匿名用户（true/false）
   - `created_at`: 创建时间

### 查看修仙日报
1. 进入 **Table Editor**
2. 选择 `reports` 表
3. 查看所有日报记录

## 方法 2：使用 SQL Editor（更灵活）

### 步骤
1. 登录 Supabase Dashboard
2. 左侧菜单 → **SQL Editor**
3. 点击 **New query**
4. 复制并运行以下查询：

### 快速测试查询

#### 查看最近的登录记录
```sql
SELECT * FROM public.login_logs 
ORDER BY created_at DESC 
LIMIT 10;
```

#### 查看所有匿名用户
```sql
SELECT id, email, is_anonymous, created_at 
FROM auth.users 
WHERE is_anonymous = true 
ORDER BY created_at DESC;
```

#### 查看用户及其登录次数
```sql
SELECT 
  u.id,
  u.is_anonymous,
  u.created_at as user_created,
  COUNT(l.id) as login_count
FROM auth.users u
LEFT JOIN public.login_logs l ON u.id = l.user_id
WHERE u.is_anonymous = true
GROUP BY u.id, u.is_anonymous, u.created_at
ORDER BY u.created_at DESC;
```

## 方法 3：在浏览器控制台测试

### 打开浏览器开发者工具
1. 按 `F12` 或 `Cmd+Option+I`（Mac）
2. 切换到 **Console** 标签

### 测试代码
在控制台运行以下代码来测试：

```javascript
// 获取当前用户
const { data: { user } } = await supabase.auth.getUser();
console.log('当前用户:', user);

// 查看登录日志
const { data: logs } = await supabase
  .from('login_logs')
  .select('*')
  .order('created_at', { ascending: false })
  .limit(5);
console.log('登录日志:', logs);

// 查看自己的报告
const { data: reports } = await supabase
  .from('reports')
  .select('*')
  .order('created_at', { ascending: false })
  .limit(5);
console.log('我的报告:', reports);
```

## 测试流程

### 1. 测试匿名登录
1. 打开应用页面
2. 打开浏览器控制台（F12）
3. 查看是否有错误
4. 在 Supabase Dashboard 中检查 `auth.users` 表，应该看到新的匿名用户

### 2. 测试登录日志
1. 刷新页面几次
2. 在 Supabase Dashboard 中查看 `login_logs` 表
3. 应该看到每次访问都有新的登录记录

### 3. 测试数据写入
1. 在应用中进行一些操作（比如创建报告）
2. 在 Supabase Dashboard 中查看相应的表
3. 确认数据已保存

## 常见问题排查

### 问题 1：看不到数据
- 检查 RLS 策略是否正确设置
- 确认当前用户有权限查看自己的数据
- 检查表是否正确创建

### 问题 2：无法插入数据
- 检查 RLS 策略是否允许 INSERT
- 确认 `user_id` 字段值正确
- 查看浏览器控制台的错误信息

### 问题 3：匿名用户未创建
- 确认在 Supabase Dashboard 中已启用匿名登录
- 检查浏览器控制台是否有错误
- 查看网络请求，确认 API 调用是否成功

## 推荐的测试 SQL 脚本

我已经创建了 `supabase_test_queries.sql` 文件，包含多个有用的测试查询。你可以：
1. 在 Supabase SQL Editor 中打开该文件
2. 复制需要的查询
3. 运行并查看结果

## 实时监控

你还可以在 Supabase Dashboard 中：
- **Logs** → 查看 API 请求日志
- **Database** → **Replication** → 查看数据变更
- **Authentication** → **Users** → 查看所有用户
