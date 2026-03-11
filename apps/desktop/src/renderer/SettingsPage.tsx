import React, { useState, useEffect } from 'react';
import { Card, Input, Button } from '@localclaw/ui';

interface ModelConfig {
  id: string;
  name: string;
  provider: string;
  apiKey: string;
  enabled: boolean;
}

export function SettingsPage() {
  const [glmApiKey, setGlmApiKey] = useState('');
  const [deepseekApiKey, setDeepseekApiKey] = useState('');
  const [minimaxApiKey, setMinimaxApiKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load saved API keys
    loadApiKeys();
  }, []);

  const loadApiKeys = async () => {
    try {
      if (window.electron) {
        const config = await window.electron.getConfig();
        if (config) {
          setGlmApiKey(config.glmApiKey || '');
          setDeepseekApiKey(config.deepseekApiKey || '');
          setMinimaxApiKey(config.minimaxApiKey || '');
        }
      }
    } catch (error) {
      console.error('Failed to load config:', error);
    }
  };

  const handleSave = async () => {
    try {
      if (window.electron) {
        await window.electron.saveConfig({
          glmApiKey,
          deepseekApiKey,
          minimaxApiKey,
        });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch (error) {
      console.error('Failed to save config:', error);
      alert('保存配置失败');
    }
  };

  const handleTest = async (provider: string, apiKey: string) => {
    if (!apiKey) {
      alert('请先输入 API Key');
      return;
    }

    // Here you would implement actual API testing
    alert(`${provider} API Key 测试功能开发中...\n\n已保存的 Key: ${apiKey.substring(0, 10)}...`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">设置</h1>
          <p className="text-gray-600">配置您的 AI 模型提供商 API 密钥</p>
        </div>

        {/* API Keys Section */}
        <Card title="API 密钥配置" className="mb-6">
          <div className="space-y-6">
            {/* GLM */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  GLM (智谱AI)
                </label>
                <button
                  onClick={() => handleTest('GLM', glmApiKey)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  测试连接
                </button>
              </div>
              <Input
                type="password"
                placeholder="请输入 GLM API Key"
                value={glmApiKey}
                onChange={(e) => setGlmApiKey(e.target.value)}
                className="w-full"
              />
              <p className="mt-1 text-xs text-gray-500">
                获取 API Key:{' '}
                <a
                  href="https://open.bigmodel.cn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://open.bigmodel.cn
                </a>
              </p>
            </div>

            {/* DeepSeek */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  DeepSeek
                </label>
                <button
                  onClick={() => handleTest('DeepSeek', deepseekApiKey)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  测试连接
                </button>
              </div>
              <Input
                type="password"
                placeholder="请输入 DeepSeek API Key"
                value={deepseekApiKey}
                onChange={(e) => setDeepseekApiKey(e.target.value)}
                className="w-full"
              />
              <p className="mt-1 text-xs text-gray-500">
                获取 API Key:{' '}
                <a
                  href="https://platform.deepseek.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://platform.deepseek.com
                </a>
              </p>
            </div>

            {/* MiniMax */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  MiniMax
                </label>
                <button
                  onClick={() => handleTest('MiniMax', minimaxApiKey)}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  测试连接
                </button>
              </div>
              <Input
                type="password"
                placeholder="请输入 MiniMax API Key"
                value={minimaxApiKey}
                onChange={(e) => setMinimaxApiKey(e.target.value)}
                className="w-full"
              />
              <p className="mt-1 text-xs text-gray-500">
                获取 API Key:{' '}
                <a
                  href="https://www.minimaxi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://www.minimaxi.com
                </a>
              </p>
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-sm text-gray-600">
                至少配置一个 API Key 才能使用技能功能
              </span>
              <div className="flex items-center gap-3">
                {saved && (
                  <span className="text-sm text-green-600">✓ 已保存</span>
                )}
                <Button onClick={handleSave}>保存配置</Button>
              </div>
            </div>
          </div>
        </Card>

        {/* About Section */}
        <Card title="关于" className="mb-6">
          <div className="space-y-2 text-sm text-gray-600">
            <p>
              <strong>LocalClaw</strong> - OpenClaw 桌面客户端
            </p>
            <p>版本: 0.1.0</p>
            <p>
              GitHub:{' '}
              <a
                href="https://github.com/localclaw/localclaw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                github.com/localclaw/localclaw
              </a>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
