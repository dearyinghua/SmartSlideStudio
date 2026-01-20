import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTemplateStore } from '../store/templateStore';
import { Template } from '../types/template';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './TemplateEditor.css';

const TemplateEditor: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTemplate, loadTemplate, saveTemplate } = useTemplateStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('');
  const [html, setHtml] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showPlaceholderDialog, setShowPlaceholderDialog] = useState(false);
  const [placeholderType, setPlaceholderType] = useState('');
  const [placeholderName, setPlaceholderName] = useState('');
  const [fileTemplate, setFileTemplate] = useState<Template | null>(null);

  const isEditing = !!id;

  const loadFileTemplate = async (templateId: string) => {
    try {
      const templateFiles = [
        'basic-teaching.html',
        'algorithm-demo.html',
        'code-explanation.html',
        'comprehensive-teaching.html',
      ];

      const file = templateFiles.find(f => f.replace('.html', '') === templateId);
      if (file) {
        const response = await fetch(`/templates/${file}`);
        const htmlContent = await response.text();
        const name = file.replace('.html', '').replace(/-/g, ' ');

        const template: Template = {
          id: templateId,
          name: name,
          html: htmlContent,
          description: getTemplateDescription(name),
          icon: getTemplateIconByName(name),
          placeholders: [],
        };

        setFileTemplate(template);
      }
    } catch (error) {
      console.error('Failed to load file template:', error);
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

  const getTemplateIconByName = (name: string): string => {
    const icons: Record<string, string> = {
      'basic teaching': '📚',
      'algorithm demo': '🎬',
      'code explanation': '💻',
      'comprehensive teaching': '🎯',
    };
    return icons[name.toLowerCase()] || '📄';
  };

  useEffect(() => {
    if (isEditing && id) {
      loadTemplate(id);
      loadFileTemplate(id);
    }
  }, [isEditing, id, loadTemplate]);

  useEffect(() => {
    const template = fileTemplate || currentTemplate;
    if (template) {
      setName(template.name);
      setDescription(template.description || '');
      setIcon(template.icon || '');
      setHtml(template.html);
    }
  }, [currentTemplate, fileTemplate]);

  const handleSave = async () => {
    if (!name.trim()) {
      alert('请输入模板名称');
      return;
    }

    if (fileTemplate) {
      alert('系统预设模版不可直接保存，请使用"另存为"功能创建新模版');
      return;
    }

    setIsSaving(true);
    try {
      const templateId = isEditing ? id : `template-${Date.now()}`;
      await saveTemplate({
        id: templateId,
        name,
        description,
        icon,
        html,
        placeholders: [],
      });
      alert('保存成功');
      navigate('/templates');
    } catch (error) {
      alert('保存失败: ' + (error as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAs = async () => {
    if (!name.trim()) {
      alert('请输入模板名称');
      return;
    }

    setIsSaving(true);
    try {
      const templateId = `template-${Date.now()}`;
      await saveTemplate({
        id: templateId,
        name,
        description,
        icon,
        html,
        placeholders: [],
      });
      alert('另存为成功');
      navigate('/templates');
    } catch (error) {
      alert('保存失败: ' + (error as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('确定要取消吗？未保存的更改将丢失。')) {
      navigate('/templates');
    }
  };

  const handleInsertPlaceholder = (type: string) => {
    setPlaceholderType(type);
    setPlaceholderName('');
    setShowPlaceholderDialog(true);
  };

  const handleConfirmPlaceholder = () => {
    if (!placeholderName.trim()) {
      alert('请输入组件名称');
      return;
    }

    const placeholder = `<${placeholderType} name="${placeholderName}"/>`;
    setHtml(html + placeholder);
    setShowPlaceholderDialog(false);
    setPlaceholderName('');
  };

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ color: [] }, { background: [] }],
      ['link', 'image'],
      ['clean'],
    ],
  };

  return (
    <div className="template-editor">
      <div className="template-editor-header">
        <div className="header-left">
          <nav className="breadcrumb-nav">
            <span className="breadcrumb-item" onClick={handleCancel}>主页</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item" onClick={handleCancel}>模版管理</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">{isEditing ? '编辑模板' : '新建模板'}</span>
          </nav>
        </div>
        <div className="header-actions">
          {fileTemplate && (
            <button
              className="btn btn-secondary"
              onClick={handleSaveAs}
              disabled={isSaving}
            >
              {isSaving ? '保存中...' : '另存为'}
            </button>
          )}
          {!fileTemplate && (
            <button
              className="btn btn-primary"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? '保存中...' : '保存'}
            </button>
          )}
        </div>
      </div>

      <div className="template-editor-content">
        <div className="template-form-section">
          <div className="form-row">
            <div className="form-item">
              <label>模板名称</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="输入模板名称..."
                className="template-name-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-item">
              <label>模板描述</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="输入模板描述..."
                className="template-name-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-item">
              <label>模板图标</label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="输入图标emoji，如：📚"
                className="template-name-input"
              />
            </div>
          </div>
        </div>

        <div className="template-editor-split">
          <div className="editor-container">
            <label>模板内容</label>
            <div className="placeholder-toolbar">
              <button
                className="placeholder-btn"
                onClick={() => handleInsertPlaceholder('RichText')}
              >
                📝 富文本
              </button>
              <button
                className="placeholder-btn"
                onClick={() => handleInsertPlaceholder('RichTextList')}
              >
                📋 文本列表
              </button>
              <button
                className="placeholder-btn"
                onClick={() => handleInsertPlaceholder('CodeText')}
              >
                💻 代码
              </button>
              <button
                className="placeholder-btn"
                onClick={() => handleInsertPlaceholder('Algorithm')}
              >
                🎬 算法动画
              </button>
            </div>
            <ReactQuill
              theme="snow"
              value={html}
              onChange={setHtml}
              modules={modules}
              placeholder="开始编辑模板内容，可以插入组件占位符..."
            />
          </div>

          <div className="preview-container">
            <label>预览</label>
            <div
              className="preview-content"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </div>

      {showPlaceholderDialog && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>插入组件占位符</h3>
              <button
                className="modal-close"
                onClick={() => setShowPlaceholderDialog(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <label>组件类型</label>
              <input
                type="text"
                value={placeholderType}
                disabled
                className="modal-input"
              />
              <label>组件名称</label>
              <input
                type="text"
                value={placeholderName}
                onChange={(e) => setPlaceholderName(e.target.value)}
                placeholder="输入组件名称..."
                className="modal-input"
                autoFocus
              />
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setShowPlaceholderDialog(false)}
              >
                取消
              </button>
              <button className="btn btn-primary" onClick={handleConfirmPlaceholder}>
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateEditor;
