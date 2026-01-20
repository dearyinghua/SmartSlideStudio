import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTemplateStore } from '../store/templateStore';
import { Template } from '../types/template';
import './TemplateManager.css';

const TemplateManager: React.FC = () => {
  const navigate = useNavigate();
  const { templates, loadTemplates, deleteTemplate, isLoading } = useTemplateStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [fileTemplates, setFileTemplates] = useState<Template[]>([]);

  useEffect(() => {
    loadTemplates();
    loadFileTemplates();
  }, [loadTemplates]);

  const loadFileTemplates = async () => {
    try {
      const templateFiles = [
        'basic-teaching.html',
        'algorithm-demo.html',
        'code-explanation.html',
        'comprehensive-teaching.html',
      ];

      const loadedTemplates: Template[] = [];

      for (const file of templateFiles) {
        try {
          const response = await fetch(`/templates/${file}`);
          const html = await response.text();
          const name = file.replace('.html', '').replace(/-/g, ' ');

          loadedTemplates.push({
            id: file.replace('.html', ''),
            name: name,
            html,
            description: getTemplateDescription(name),
          });
        } catch (error) {
          console.error(`Failed to load template ${file}:`, error);
        }
      }

      setFileTemplates(loadedTemplates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const getTemplateDescription = (name: string): string => {
    const descriptions: Record<string, string> = {
      'basic teaching': '适用于基础教学场景，包含富文本和文本列表组件',
      'algorithm demo': '包含算法动画和代码组件，适合算法教学',
      'code explanation': '适用于代码教学，包含代码高亮和解析',
      'comprehensive teaching': '包含多种组件类型，适合复杂课程',
    };
    return descriptions[name.toLowerCase()] || '教学课件模板';
  };

  const getTemplateIcon = (template: Template): string => {
    if (template.icon) {
      return template.icon;
    }
    const icons: Record<string, string> = {
      'basic teaching': '📚',
      'algorithm demo': '🎬',
      'code explanation': '💻',
      'comprehensive teaching': '🎯',
    };
    return icons[template.name.toLowerCase()] || '📄';
  };

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFileTemplates = fileTemplates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const allTemplates = [...filteredTemplates, ...filteredFileTemplates];

  const handleCreateTemplate = () => {
    navigate('/templates/new');
  };

  const handleEditTemplate = (templateId: string) => {
    navigate(`/templates/edit/${templateId}`);
  };

  const handleUseTemplate = (templateId: string) => {
    navigate(`/courses/new/${templateId}`);
  };

  const handleDeleteTemplate = async (templateId: string) => {
    if (window.confirm('确定要删除这个模板吗？')) {
      await deleteTemplate(templateId);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="template-manager loading">
        <div className="loading-spinner"></div>
        <p>加载中...</p>
      </div>
    );
  }

  return (
    <div className="template-manager">
      <div className="template-manager-header">
        <div className="header-left">
          <nav className="breadcrumb-nav">
            <span className="breadcrumb-item" onClick={handleBackToHome}>主页</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">模版管理</span>
          </nav>
        </div>
        <button className="btn btn-primary" onClick={handleCreateTemplate}>
          + 新建模板
        </button>
      </div>

      <div className="template-manager-search">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="搜索模板..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="template-content">
        {allTemplates.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📁</div>
            <p>{searchQuery ? '没有找到匹配的模板' : '暂无模板，点击上方按钮创建新模板'}</p>
          </div>
        ) : (
          <div className="templates-grid">
            {allTemplates.map((template) => (
              <div key={template.id} className="template-card">
                <div className="template-card-header">
                  <div className="template-icon">{getTemplateIcon(template)}</div>
                  <div className="template-title">
                    <h3>{template.name}</h3>
                  </div>
                </div>
                <div className="template-card-body">
                  {template.description && (
                    <p className="template-description">{template.description}</p>
                  )}
                </div>
                <div className="template-card-footer">
                  <div className="template-actions">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleEditTemplate(template.id)}
                      title="编辑模板"
                    >
                      编辑
                    </button>
                    <button
                      className="action-btn use-btn"
                      onClick={() => handleUseTemplate(template.id)}
                      title="使用模板"
                    >
                      使用
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDeleteTemplate(template.id)}
                      title="删除模板"
                    >
                      删除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateManager;
