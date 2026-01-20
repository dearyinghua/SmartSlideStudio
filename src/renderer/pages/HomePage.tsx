import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 'templates',
      title: '模板管理',
      description: '浏览、创建和管理教学模板',
      icon: '📁',
      color: '#2196f3',
      action: () => navigate('/templates'),
    },
    {
      id: 'create-template',
      title: '新建模板',
      description: '使用富文本编辑器创建新模板',
      icon: '✏️',
      color: '#4caf50',
      action: () => navigate('/templates/new'),
    },
    {
      id: 'help',
      title: '使用帮助',
      description: '查看使用文档和教程',
      icon: '❓',
      color: '#ff9800',
      action: () => {
        alert('帮助文档正在开发中...');
      },
    },
  ];

  const recentTemplates = [
    { id: 'basic-teaching', name: '基础教学模板', description: '适用于基础教学场景' },
    { id: 'algorithm-demo', name: '算法演示模板', description: '包含算法动画组件' },
    { id: 'code-explanation', name: '代码讲解模板', description: '适用于代码教学' },
    { id: 'comprehensive-teaching', name: '综合教学模板', description: '包含多种组件类型' },
  ];

  return (
    <div className="home-page">
      <div className="home-header">
        <h1 className="home-title">SmartSlide Studio</h1>
        <p className="home-subtitle">专业教学课件制作平台</p>
      </div>

      <div className="home-content">
        <div className="features-section">
          <h2 className="section-title">快速开始</h2>
          <div className="features-grid">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="feature-card"
                onClick={feature.action}
                style={{ '--feature-color': feature.color } as React.CSSProperties}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="templates-section">
          <h2 className="section-title">推荐模板</h2>
          <div className="templates-grid">
            {recentTemplates.map((template) => (
              <div
                key={template.id}
                className="template-card"
                onClick={() => navigate(`/courses/new/${template.id}`)}
              >
                <div className="template-icon">📄</div>
                <h3 className="template-name">{template.name}</h3>
                <p className="template-description">{template.description}</p>
                <div className="template-action">使用此模板 →</div>
              </div>
            ))}
          </div>
        </div>

        <div className="info-section">
          <div className="info-card">
            <h3 className="info-title">💡 使用提示</h3>
            <ul className="info-list">
              <li>选择合适的模板开始创建课件</li>
              <li>使用占位符组件丰富课件内容</li>
              <li>实时预览课件效果</li>
              <li>导出为独立的HTML文件</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
