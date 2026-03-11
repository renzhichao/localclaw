import { Skill, SkillInput, SkillOutput } from '@localclaw/types';
import { SkillsEngine } from '../engine';

// Text Writing Skill
export const textWritingSkill: Skill = {
  id: 'content-text-writing',
  name: '文本写作助手',
  category: 'content-creation',
  version: '1.0.0',
  description: '帮助您撰写各种类型的文本内容，包括文章、博客、营销文案等',
  config: {
    parameters: [
      {
        name: 'topic',
        type: 'text',
        label: '主题',
        required: true,
        placeholder: '请输入写作主题',
      },
      {
        name: 'type',
        type: 'select',
        label: '内容类型',
        required: true,
        options: ['文章', '博客', '营销文案', '社交媒体', '邮件'],
        default: '文章',
      },
      {
        name: 'length',
        type: 'select',
        label: '篇幅',
        required: false,
        options: ['短篇(300字以内)', '中篇(300-800字)', '长篇(800字以上)'],
        default: '中篇(300-800字)',
      },
      {
        name: 'tone',
        type: 'select',
        label: '语气风格',
        required: false,
        options: ['正式', '轻松', '专业', '创意'],
        default: '专业',
      },
    ],
    temperature: 0.8,
    maxTokens: 2000,
  },
  async execute(input: SkillInput, engine?: SkillsEngine): Promise<SkillOutput> {
    const { topic, type, length, tone } = input.params as {
      topic: string;
      type: string;
      length: string;
      tone: string;
    };

    if (!engine) {
      return { success: false, error: 'SkillsEngine not provided' };
    }

    const prompt = `请帮我写一篇${type}，主题是：${topic}。

要求：
- 篇幅：${length}
- 语气：${tone}
- 内容要有逻辑性和可读性
- 结构清晰，分段明确`;

    const systemMessage = '你是一位专业的内容创作助手，擅长撰写各类文本内容。';

    try {
      const content = await engine.executeWithLLM(prompt, systemMessage);
      return {
        success: true,
        result: {
          content,
          metadata: { type, length, tone },
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
};

// Code Assistant Skill
export const codeAssistantSkill: Skill = {
  id: 'dev-code-assistant',
  name: '代码助手',
  category: 'code-development',
  version: '1.0.0',
  description: '帮助您编写、调试和优化代码',
  config: {
    parameters: [
      {
        name: 'task',
        type: 'select',
        label: '任务类型',
        required: true,
        options: ['编写代码', '调试代码', '代码优化', '代码解释', '添加注释'],
        default: '编写代码',
      },
      {
        name: 'language',
        type: 'select',
        label: '编程语言',
        required: true,
        options: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Go', 'Rust', 'Other'],
        default: 'TypeScript',
      },
      {
        name: 'description',
        type: 'textarea',
        label: '详细描述',
        required: true,
        placeholder: '请详细描述您的需求...',
      },
      {
        name: 'code',
        type: 'textarea',
        label: '现有代码',
        required: false,
        placeholder: '如果有现有代码，请粘贴在这里...',
      },
    ],
    temperature: 0.3,
    maxTokens: 2000,
  },
  async execute(input: SkillInput, engine?: SkillsEngine): Promise<SkillOutput> {
    const { task, language, description, code } = input.params as {
      task: string;
      language: string;
      description: string;
      code?: string;
    };

    if (!engine) {
      return { success: false, error: 'SkillsEngine not provided' };
    }

    let prompt = `任务：${task}\n编程语言：${language}\n描述：${description}`;

    if (code) {
      prompt += `\n\n现有代码：\n\`\`\`\n${code}\n\`\`\``;
    }

    const systemMessage = `你是一位专业的编程助手，精通多种编程语言。请提供清晰、可执行的代码，并附上必要的说明。`;

    try {
      const content = await engine.executeWithLLM(prompt, systemMessage);
      return {
        success: true,
        result: {
          content,
          metadata: { task, language },
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
};

// Data Analysis Skill
export const dataAnalysisSkill: Skill = {
  id: 'office-data-analysis',
  name: '数据分析助手',
  category: 'office-efficiency',
  version: '1.0.0',
  description: '帮助您分析数据、生成报告和提供洞察',
  config: {
    parameters: [
      {
        name: 'data',
        type: 'textarea',
        label: '数据描述',
        required: true,
        placeholder: '请描述您的数据...',
      },
      {
        name: 'task',
        type: 'select',
        label: '分析任务',
        required: true,
        options: ['趋势分析', '统计分析', '数据解读', '报告生成', '可视化建议'],
        default: '数据分析',
      },
      {
        name: 'context',
        type: 'textarea',
        label: '背景信息',
        required: false,
        placeholder: '提供更多背景信息有助于更好的分析...',
      },
    ],
    temperature: 0.5,
    maxTokens: 2000,
  },
  async execute(input: SkillInput, engine?: SkillsEngine): Promise<SkillOutput> {
    const { data, task, context } = input.params as {
      data: string;
      task: string;
      context?: string;
    };

    if (!engine) {
      return { success: false, error: 'SkillsEngine not provided' };
    }

    let prompt = `分析任务：${task}\n数据：${data}`;

    if (context) {
      prompt += `\n\n背景信息：${context}`;
    }

    const systemMessage = '你是一位专业的数据分析师，擅长从数据中发现洞察并提供有价值的分析。';

    try {
      const content = await engine.executeWithLLM(prompt, systemMessage);
      return {
        success: true,
        result: {
          content,
          metadata: { task },
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
};

// Financial Research Skill
export const financialResearchSkill: Skill = {
  id: 'financial-research',
  name: '金融研究助手',
  category: 'financial-research',
  version: '1.0.0',
  description: '帮助您进行金融数据分析、市场研究和投资决策支持',
  config: {
    parameters: [
      {
        name: 'focus',
        type: 'select',
        label: '研究领域',
        required: true,
        options: ['市场分析', '公司研究', '行业报告', '投资策略', '风险评估'],
        default: '市场分析',
      },
      {
        name: 'target',
        type: 'text',
        label: '研究目标',
        required: true,
        placeholder: '股票代码、公司名称或市场名称...',
      },
      {
        name: 'query',
        type: 'textarea',
        label: '具体问题',
        required: true,
        placeholder: '请描述您想了解的具体问题...',
      },
    ],
    temperature: 0.6,
    maxTokens: 2000,
  },
  async execute(input: SkillInput, engine?: SkillsEngine): Promise<SkillOutput> {
    const { focus, target, query } = input.params as {
      focus: string;
      target: string;
      query: string;
    };

    if (!engine) {
      return { success: false, error: 'SkillsEngine not provided' };
    }

    const prompt = `研究领域：${focus}\n研究目标：${target}\n具体问题：${query}\n\n请提供专业的金融分析和见解。`;

    const systemMessage =
      '你是一位专业的金融分析师，具有丰富的市场研究、公司分析和投资策略经验。请基于专业知识提供客观、有见地的分析。';

    try {
      const content = await engine.executeWithLLM(prompt, systemMessage);
      return {
        success: true,
        result: {
          content,
          metadata: { focus, target },
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
};

// Marketing Content Skill
export const marketingContentSkill: Skill = {
  id: 'marketing-content',
  name: '营销文案助手',
  category: 'marketing-promotion',
  version: '1.0.0',
  description: '帮助您创建吸引人的营销文案和广告内容',
  config: {
    parameters: [
      {
        name: 'product',
        type: 'text',
        label: '产品/服务',
        required: true,
        placeholder: '请输入产品或服务名称...',
      },
      {
        name: 'type',
        type: 'select',
        label: '文案类型',
        required: true,
        options: ['广告文案', '社交媒体文案', '产品介绍', '宣传语', '邮件营销'],
        default: '广告文案',
      },
      {
        name: 'audience',
        type: 'text',
        label: '目标受众',
        required: true,
        placeholder: '请描述您的目标受众...',
      },
      {
        name: 'highlights',
        type: 'textarea',
        label: '核心卖点',
        required: false,
        placeholder: '列出产品或服务的核心卖点...',
      },
    ],
    temperature: 0.9,
    maxTokens: 2000,
  },
  async execute(input: SkillInput, engine?: SkillsEngine): Promise<SkillOutput> {
    const { product, type, audience, highlights } = input.params as {
      product: string;
      type: string;
      audience: string;
      highlights?: string;
    };

    if (!engine) {
      return { success: false, error: 'SkillsEngine not provided' };
    }

    let prompt = `请为"${product}"创建${type}。\n\n目标受众：${audience}`;

    if (highlights) {
      prompt += `\n\n核心卖点：\n${highlights}`;
    }

    prompt += '\n\n请创作吸引人、有说服力的营销文案。';

    const systemMessage =
      '你是一位专业的营销文案撰稿人，擅长创作吸引人的营销内容，能够抓住目标受众的注意力并激发购买欲望。';

    try {
      const content = await engine.executeWithLLM(prompt, systemMessage);
      return {
        success: true,
        result: {
          content,
          metadata: { type, product, audience },
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
};
