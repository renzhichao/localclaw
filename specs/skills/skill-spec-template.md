# Skill Specification Template

**Skill ID**: `category-skill-name`
**Version**: 1.0.0
**Status**: Draft | Review | Approved | Deprecated
**Category**: content-creation | office-efficiency | code-development | financial-research | marketing-promotion
**Last Updated**: YYYY-MM-DD

## Overview

**Name**: 技能名称
**Description**: 技能功能描述（1-2句话）
**Use Cases**: 主要使用场景

## Metadata

```yaml
skill_id: category-skill-name
name: 技能名称
category: 技能分类
version: 1.0.0
author: LocalClaw Team
license: MIT
tags:
  - tag1
  - tag2
dependencies: []
model_requirements:
  min_tokens: 2000
  recommended_model: GLM-5
  supports_streaming: true
```

## Configuration

### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| param1 | string | Yes | - | 参数说明 |
| param2 | number | No | 10 | 参数说明 |
| param3 | select | No | option1 | 参数说明 |

### UI Schema

```typescript
interface SkillParams {
  param1: string;
  param2?: number;
  param3?: 'option1' | 'option2' | 'option3';
}

const uiSchema = {
  param1: {
    type: 'text',
    label: '参数1',
    placeholder: '请输入...',
    required: true,
  },
  param2: {
    type: 'number',
    label: '参数2',
    min: 1,
    max: 100,
    default: 10,
  },
  param3: {
    type: 'select',
    label: '参数3',
    options: [
      { value: 'option1', label: '选项1' },
      { value: 'option2', label: '选项2' },
      { value: 'option3', label: '选项3' },
    ],
    default: 'option1',
  },
};
```

## Prompt Templates

### System Prompt

```markdown
你是一位专业的{{role}}。

你的任务是：
1. 任务1
2. 任务2
3. 任务3

## 工作流程
1. 分析用户输入
2. 根据规则处理
3. 输出结果

## 输出要求
- 格式：{{output_format}}
- 风格：{{style}}
- 长度：{{length}}
```

### User Prompt Template

```markdown
{{#if param1}}
基于以下信息：{{param1}}
{{/if}}

{{#if param2}}
参数设置为：{{param2}}
{{/if}}

请完成：{{user_input}}
```

## Tools Required

List any tools or APIs this skill needs:

```yaml
tools:
  - name: tool-name
    type: api | file | search | calculator
    description: Tool description
    config:
      endpoint: https://api.example.com
      method: POST
      auth_required: true
```

## Input/Output Specification

### Input

```typescript
interface SkillInput {
  userMessage: string;
  params: SkillParams;
  context?: {
    conversationHistory: Message[];
    userData: Record<string, any>;
  };
}
```

### Output

```typescript
interface SkillOutput {
  success: boolean;
  result: {
    content: string;
    metadata?: Record<string, any>;
    artifacts?: Artifact[];
  };
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

interface Artifact {
  type: 'text' | 'image' | 'file' | 'link';
  content: string;
  metadata?: Record<string, any>;
}
```

## Examples

### Example 1

**Input**:
```json
{
  "userMessage": "帮我写一篇小红书笔记，推荐这款蓝牙耳机",
  "params": {
    "param1": "学生党必入！这款平价耳机太香了",
    "param2": 1000,
    "param3": "热情推荐"
  }
}
```

**Output**:
```json
{
  "success": true,
  "result": {
    "content": "学生党必入！这款平价耳机太香了 🎧\n\n...",
    "metadata": {
      "wordCount": 500,
      "estimatedReadingTime": 2
    }
  }
}
```

## Testing

### Test Cases

```typescript
describe('Skill Name', () => {
  it('should handle basic input', async () => {
    const input = { /* test input */ };
    const output = await skill.execute(input);
    expect(output.success).toBe(true);
  });

  it('should handle errors gracefully', async () => {
    const input = { /* invalid input */ };
    const output = await skill.execute(input);
    expect(output.success).toBe(false);
  });
});
```

## Performance Requirements

| Metric | Target | Notes |
|--------|--------|-------|
| Response Time | < 5s | For typical input |
| Max Input Length | 5000 tokens | - |
| Max Output Length | 2000 tokens | - |
| Success Rate | > 95% | - |

## Localization

Supported languages:

| Language | Code | Status |
|----------|------|--------|
| Chinese | zh-CN | ✅ |
| English | en-US | 🔄 |
| Japanese | ja-JP | ⏳ |

## Changelog

### Version 1.0.0 (YYYY-MM-DD)
- Initial release
- Basic functionality implemented
