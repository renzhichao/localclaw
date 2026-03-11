import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Button, Card } from '@localclaw/ui';
import { SettingsPage } from './SettingsPage';

function HomePage() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const skills = [
    { id: 'content-text-writing', name: '文本写作助手', description: '帮助您撰写各种类型的文本内容' },
    { id: 'dev-code-assistant', name: '代码助手', description: '帮助您编写、调试和优化代码' },
    { id: 'office-data-analysis', name: '数据分析助手', description: '帮助您分析数据、生成报告' },
    { id: 'financial-research', name: '金融研究助手', description: '金融数据分析和投资决策支持' },
    { id: 'marketing-content', name: '营销文案助手', description: '创建吸引人的营销文案' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">L</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">LocalClaw</h1>
          </div>
          <nav className="flex space-x-4">
            <Link to="/" className="text-gray-700 hover:text-gray-900">
              首页
            </Link>
            <Link to="/skills" className="text-gray-700 hover:text-gray-900">
              技能
            </Link>
            <Link to="/settings" className="text-gray-700 hover:text-gray-900">
              设置
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            欢迎使用 LocalClaw
          </h2>
          <p className="text-gray-600">
            选择一个技能开始使用，或者浏览所有可用的功能
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <Card
              key={skill.id}
              title={skill.name}
              description={skill.description}
              className="cursor-pointer hover:shadow-lg transition-shadow"
            >
              <Button
                onClick={() => setSelectedSkill(skill.id)}
                className="w-full mt-4"
              >
                使用技能
              </Button>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">快速操作</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-blue-50">
              <h4 className="font-medium text-blue-900">新建对话</h4>
              <p className="text-sm text-blue-700 mt-1">开始一个新的对话</p>
            </Card>
            <Card className="bg-green-50">
              <h4 className="font-medium text-green-900">浏览技能</h4>
              <p className="text-sm text-green-700 mt-1">探索所有可用的技能</p>
            </Card>
            <Card className="bg-purple-50">
              <h4 className="font-medium text-purple-900">配置模型</h4>
              <p className="text-sm text-purple-700 mt-1">设置您的 AI 模型</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function SkillsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">技能库</h1>
        <p className="text-gray-600">技能库开发中...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
