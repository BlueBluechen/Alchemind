import OpenAI from 'openai';

// 初始化 DeepSeek 客户端（兼容 OpenAI 协议）
const client = new OpenAI({
  baseURL: 'https://api.deepseek.com', // 指向 DeepSeek API
  apiKey: import.meta.env.VITE_DEEPSEEK_API_KEY, // 从环境变量获取 API Key
  dangerouslyAllowBrowser: true, // 允许在前端直接调用
});

// 用户统计数据接口
export interface UserStats {
  // 可以根据实际项目需求添加更多统计字段
  // 例如：情绪记录次数、炼丹次数、许愿次数等
  emotionRecords?: number;      // 情绪记录次数
  alchemyCount?: number;         // 炼丹次数
  wishCount?: number;            // 许愿次数
  pillCount?: number;            // 丹药生成次数
  [key: string]: number | undefined; // 允许扩展其他统计字段
}

// 情绪分析结果接口
export interface EmotionAnalysisResult {
  焦虑: number;  // 0-100
  自责: number;  // 0-100
  忧愁: number;  // 0-100
}

// 关键词提取结果接口
export interface KeywordExtractionResult {
  keywordIndex: number;  // 关键词在列表中的索引
}

// 丹药名字生成结果接口
export interface PillNameResult {
  name: string;  // 丹药名字，例如："勇气丹"、"平静丹"、"希望丹"等
}

/**
 * 从祝福语中提取关键词
 * @param blessing 用户输入的祝福语
 * @param possibleKeywords 可能的关键词列表
 * @returns 关键词在列表中的索引
 */
export async function extractKeywordFromBlessing(
  blessing: string,
  possibleKeywords: string[]
): Promise<number> {
  const MODEL = 'deepseek-chat';
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

  // 验证 API Key
  if (!apiKey) {
    throw new Error('DeepSeek API Key 未配置，请检查 .env.local 文件');
  }

  // 构建 prompt
  const keywordsList = possibleKeywords.map((kw, idx) => `${idx}: ${kw}`).join('\n');
  const prompt = `
你是一位专业的文本分析AI。请分析用户输入的祝福语，从给定的关键词列表中选择一个最匹配的关键词。

用户输入的祝福语："${blessing}"

可选关键词列表（索引: 关键词）：
${keywordsList}

请仔细分析用户的祝福语，选择最能代表或最符合祝福语含义的一个关键词。

请严格按照以下JSON格式返回结果，只返回索引数字（0到${possibleKeywords.length - 1}之间的整数）：
{
  "keywordIndex": 数字（0-${possibleKeywords.length - 1}）
}

只返回JSON，不要有其他内容。
`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: '你是一位专业的文本分析AI，擅长从文本中提取关键概念。请严格按照JSON格式返回结果，只返回索引数字。',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3, // 降低温度以获得更一致的结果
      stream: false,
      response_format: { type: 'json_object' }, // 要求返回JSON格式
    });

    // 解析返回的JSON
    const content = completion.choices[0]?.message?.content || '{}';
    
    try {
      const result = JSON.parse(content) as KeywordExtractionResult;
      const index = result.keywordIndex;
      
      // 验证索引是否在有效范围内
      if (typeof index !== 'number' || index < 0 || index >= possibleKeywords.length) {
        console.warn(`Invalid keyword index: ${index}, using default 0`);
        return 0;
      }
      
      return index;
    } catch (parseError) {
      console.error('Failed to parse keyword extraction result:', parseError);
      console.error('Raw content:', content);
      // 如果解析失败，返回默认索引 0
      return 0;
    }
  } catch (error: any) {
    console.error('AI Service Error:', error);

    // 处理不同类型的错误
    if (error instanceof OpenAI.APIError) {
      if (error.status === 401) {
        throw new Error('认证失败 (401)，请检查 API Key 是否正确');
      } else if (error.status === 429) {
        throw new Error('请求过于频繁 (429)，请稍后再试');
      } else {
        throw new Error(`API 错误 (${error.status}): ${error.message}`);
      }
    } else {
      throw new Error(`提取失败: ${error.message || '未知错误'}`);
    }
  }
}

/**
 * 生成丹药名字
 * 基于用户的情绪状态和祝福关键词，分析用户内心潜在的能量和优点，生成适合的丹药名字
 * @param emotions 用户的情绪分析结果（焦虑、自责、忧愁三个维度的值）
 * @param keywords 从祝福语中提取的关键词列表
 * @returns 丹药名字（例如："勇气丹"、"平静丹"、"希望丹"）
 */
export async function generatePillName(
  emotions: { 焦虑: number; 自责: number; 忧愁: number },
  keywords: string[]
): Promise<string> {
  const MODEL = 'deepseek-chat';
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

  // 验证 API Key
  if (!apiKey) {
    throw new Error('DeepSeek API Key 未配置，请检查 .env.local 文件');
  }

  // 构建 prompt
  const prompt = `
你是一位"赛博修仙大师"AI，专门根据用户的情绪状态和祝福语来生成丹药名字。

用户的情绪状态（0-100分）：
- 焦虑：${emotions.焦虑} 分
- 自责：${emotions.自责} 分
- 忧愁：${emotions.忧愁} 分

用户的祝福关键词：${keywords.join('、') || '无'}

请根据用户的情绪现状和祝福语中的关键词，分析用户内心潜在的能量和优点，生成一个适合的丹药名字。

丹药名字要求：
1. 名称格式：X丹（例如："勇气丹"、"平静丹"、"希望丹"、"接纳丹"、"感恩丹"等）
2. 应该体现用户内心的积极能量和优点，而不是消极情绪
3. 应该与祝福关键词呼应，展现用户对自己未来的期许
4. 名字应该给人以力量和希望
5. 只返回丹药名字，例如："勇气丹"，不要添加其他文字

请严格按照以下JSON格式返回结果：
{
  "name": "丹药名字"
}

只返回JSON，不要有其他内容。
`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: '你是一位"赛博修仙大师"AI，擅长根据情绪和祝福语生成富有意义的丹药名字。请严格按照JSON格式返回结果。',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7, // 适中的创意度
      stream: false,
      response_format: { type: 'json_object' }, // 要求返回JSON格式
    });

    // 解析返回的JSON
    const content = completion.choices[0]?.message?.content || '{}';
    
    try {
      const result = JSON.parse(content) as PillNameResult;
      
      // 验证名字格式（应该以"丹"结尾）
      if (result.name && typeof result.name === 'string' && result.name.trim().endsWith('丹')) {
        return result.name.trim();
      } else {
        console.warn(`Invalid pill name format: ${result.name}, using default`);
        return '修炼丹'; // 默认名字
      }
    } catch (parseError) {
      console.error('Failed to parse pill name result:', parseError);
      console.error('Raw content:', content);
      // 如果解析失败，返回默认名字
      return '修炼丹';
    }
  } catch (error: any) {
    console.error('AI Service Error:', error);

    // 处理不同类型的错误
    if (error instanceof OpenAI.APIError) {
      if (error.status === 401) {
        throw new Error('认证失败 (401)，请检查 API Key 是否正确');
      } else if (error.status === 429) {
        throw new Error('请求过于频繁 (429)，请稍后再试');
      } else {
        throw new Error(`API 错误 (${error.status}): ${error.message}`);
      }
    } else {
      throw new Error(`生成失败: ${error.message || '未知错误'}`);
    }
  }
}

/**
 * 分析用户输入的情绪
 * @param userInput 用户输入的感受文本
 * @returns 三个维度的情绪值（0-100）
 */
export async function analyzeEmotions(userInput: string): Promise<EmotionAnalysisResult> {
  const MODEL = 'deepseek-chat';
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

  // 验证 API Key
  if (!apiKey) {
    throw new Error('DeepSeek API Key 未配置，请检查 .env.local 文件');
  }

  // 构建 prompt
  const prompt = `
你是一位专业的情绪分析AI。请分析以下用户输入的感受，评估三个情绪维度的强度（0-100分）：

用户输入："${userInput}"

请分析以下三个情绪维度，并给出0-100的数值评分：
1. 焦虑（Anxiety）：对未来的担忧、不安、紧张感
2. 自责（Self-blame）：对自己的责备、内疚、自我批评
3. 忧愁（Sadness）：悲伤、忧郁、低落情绪

请严格按照以下JSON格式返回结果，不要添加任何其他文字：
{
  "焦虑": 数字（0-100）,
  "自责": 数字（0-100）,
  "忧愁": 数字（0-100）
}

只返回JSON，不要有其他内容。
`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: '你是一位专业的情绪分析AI，擅长从文本中识别和分析情绪。请严格按照JSON格式返回结果。',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3, // 降低温度以获得更一致的分析结果
      stream: false,
      response_format: { type: 'json_object' }, // 要求返回JSON格式
    });

    // 解析返回的JSON
    const content = completion.choices[0]?.message?.content || '{}';
    
    try {
      const result = JSON.parse(content) as EmotionAnalysisResult;
      
      // 验证和规范化数值（确保在0-100范围内）
      return {
        焦虑: Math.max(0, Math.min(100, Math.round(result.焦虑 || 0))),
        自责: Math.max(0, Math.min(100, Math.round(result.自责 || 0))),
        忧愁: Math.max(0, Math.min(100, Math.round(result.忧愁 || 0))),
      };
    } catch (parseError) {
      console.error('Failed to parse emotion analysis result:', parseError);
      console.error('Raw content:', content);
      // 如果解析失败，返回默认值
      return {
        焦虑: 0,
        自责: 0,
        忧愁: 0,
      };
    }
  } catch (error: any) {
    console.error('AI Service Error:', error);

    // 处理不同类型的错误
    if (error instanceof OpenAI.APIError) {
      if (error.status === 401) {
        throw new Error('认证失败 (401)，请检查 API Key 是否正确');
      } else if (error.status === 429) {
        throw new Error('请求过于频繁 (429)，请稍后再试');
      } else {
        throw new Error(`API 错误 (${error.status}): ${error.message}`);
      }
    } else {
      throw new Error(`分析失败: ${error.message || '未知错误'}`);
    }
  }
}

/**
 * 生成每日修仙日报
 * @param stats 用户统计数据
 * @returns 生成的日报内容
 */
export async function fetchDailyReport(stats: UserStats): Promise<string> {
  const MODEL = 'deepseek-chat';
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

  // 验证 API Key
  if (!apiKey) {
    throw new Error('DeepSeek API Key 未配置，请检查 .env.local 文件');
  }

  // 构建 prompt
  const prompt = `
你是一位"赛博修仙大师"AI，专门为修仙者撰写幽默、抽象风格的每日修炼报告。

用户今日修炼数据：
${stats.emotionRecords !== undefined ? `- 情绪记录：${stats.emotionRecords} 次（心境修炼）` : ''}
${stats.alchemyCount !== undefined ? `- 炼丹次数：${stats.alchemyCount} 次（情绪炼化）` : ''}
${stats.wishCount !== undefined ? `- 许愿次数：${stats.wishCount} 次（心愿寄托）` : ''}
${stats.pillCount !== undefined ? `- 丹药生成：${stats.pillCount} 颗（修炼成果）` : ''}

请根据以上数据，生成一份幽默、抽象的每日修仙报告，包含以下部分：

1. **标题**：一个简短、抽象的标题（例如："今日修炼功德簿"）
2. **心境分析**：根据统计数据分析用户的心理状态。要幽默有趣。如果情绪记录很多，可以说他们今天情绪波动较大；如果炼丹次数多，可以说他们今天在努力炼化负面情绪。
3. **修炼建议**：
   - **宜做**：适合今天做的事情
   - **忌做**：今天应该避免的事情
4. **最终判词**：用一句话总结，风格要抽象、略带"赛博修仙"的荒诞感（例如："建议立即飞升到云端服务器"）

风格要求：
- 幽默、讽刺
- 使用网络流行语和 Gen-Z 风格
- "数字修仙"、"赛博禅意"的调性
- 语言：中文
- 控制在 300 字以内
`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: '你是一位专门写幽默、抽象风格网络文学的创意作家，擅长"赛博修仙"主题。',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 1.3, // 创意度，越高越"疯"，越低越严谨
      stream: false, // 一次性返回，不使用流式传输
    });

    // 安全地获取内容，如果失败则给默认值
    const finalContent =
      completion.choices[0]?.message?.content ||
      '大师正在冥想中...（虚空无回应）';

    return finalContent;
  } catch (error: any) {
    console.error('AI Service Error:', error);

    // 处理不同类型的错误
    if (error instanceof OpenAI.APIError) {
      if (error.status === 401) {
        throw new Error('认证失败 (401)，请检查 API Key 是否正确');
      } else if (error.status === 429) {
        throw new Error('请求过于频繁 (429)，请稍后再试');
      } else {
        throw new Error(`API 错误 (${error.status}): ${error.message}`);
      }
    } else {
      throw new Error(`生成失败: ${error.message || '未知错误'}`);
    }
  }
}
