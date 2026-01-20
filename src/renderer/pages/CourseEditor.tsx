import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTemplateStore } from '../store/templateStore';
import { useComponentStore } from '../store/componentStore';
import { useEditorStore } from '../store/editorStore';
import { parsePlaceholders, generatePlaceholderHTML, Placeholder } from '../utils/placeholderParser';
import ComponentEditor from '../components/components/ComponentEditor';
import { generateHTML } from '../utils/htmlGenerator';
import './CourseEditor.css';

const CourseEditor: React.FC = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const { currentTemplate, loadTemplate } = useTemplateStore();
  const { components, clearComponents } = useComponentStore();
  const { currentProject, setProject, isDirty, setDirty } = useEditorStore();
  const [placeholders, setPlaceholders] = useState<Placeholder[]>([]);
  const [previewHtml, setPreviewHtml] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (templateId) {
      loadTemplate(templateId);
    }
  }, [templateId, loadTemplate]);

  useEffect(() => {
    if (currentTemplate) {
      const parsedPlaceholders = parsePlaceholders(currentTemplate.html);
      setPlaceholders(parsedPlaceholders);

      const initialComponents = parsedPlaceholders.map((placeholder, index) => {
        const id = `component-${Date.now()}-${index}`;
        switch (placeholder.type) {
          case 'RichText':
            return {
              id,
              type: 'richText' as const,
              name: placeholder.name,
              content: ''
            };
          case 'RichTextList':
            return {
              id,
              type: 'richTextList' as const,
              name: placeholder.name,
              items: [{ id: `${id}-item-1`, content: '' }]
            };
          case 'CodeText':
            return {
              id,
              type: 'codeText' as const,
              name: placeholder.name,
              language: 'cpp' as const,
              code: '',
              theme: 'dark' as const
            };
          case 'Algorithm':
            return {
              id,
              type: 'algorithm' as const,
              name: placeholder.name,
              algorithm: 'bubbleSort' as const,
              parameters: {}
            };
          default:
            return null;
        }
      }).filter(Boolean);

      clearComponents();
      useComponentStore.getState().setComponents(initialComponents as any);
    }
  }, [currentTemplate, clearComponents]);

  useEffect(() => {
    if (currentTemplate) {
      let html = currentTemplate.html;

      components.forEach((component) => {
        const placeholder = `<${component.type} name="${component.name}"/>`;
        const componentHtml = generateComponentHtml(component);
        html = html.replace(placeholder, componentHtml);
      });

      setPreviewHtml(html);
    }
  }, [currentTemplate, components]);

  const handleSave = async () => {
    if (!currentTemplate) {
      alert('请先选择模板');
      return;
    }

    setIsSaving(true);
    try {
      const projectData = {
        metadata: {
          name: currentProject?.metadata.name || 'Untitled',
          version: '1.0.0',
          createdAt: currentProject?.metadata.createdAt || new Date().toISOString(),
          modifiedAt: new Date().toISOString(),
        },
        template: currentTemplate,
        components,
      };

      const result = await window.electronAPI.project.save(projectData, currentProject?.filePath);
      if (result.success) {
        setDirty(false);
        alert('保存成功');
      }
    } catch (error) {
      alert('保存失败: ' + (error as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExport = async () => {
    if (!currentTemplate) {
      alert('请先选择模板');
      return;
    }

    try {
      const html = generateHTML(currentTemplate.html, components);
      const result = await window.electronAPI.project.exportHtml(html);
      if (result.success) {
        alert('导出成功');
      }
    } catch (error) {
      alert('导出失败: ' + (error as Error).message);
    }
  };

  const handleBack = () => {
    if (isDirty && !window.confirm('确定要返回吗？未保存的更改将丢失。')) {
      return;
    }
    navigate('/templates');
  };

  const generateComponentHtml = (component: any): string => {
    switch (component.type) {
      case 'richText':
        return `<div class="rich-text-component">${component.content || '空文本'}</div>`;
      case 'richTextList':
        const items = component.items?.map((item: any) =>
          `<li>${item.content || '空项'}</li>`
        ).join('') || '';
        return `<ul class="rich-text-list-component">${items}</ul>`;
      case 'codeText':
        return `<pre class="code-text-component"><code class="language-${component.language}">${component.code || '// 空代码'}</code></pre>`;
      case 'algorithm':
        return `<div class="algorithm-component" data-algorithm="${component.algorithm}">算法动画: ${component.algorithm}</div>`;
      default:
        return '<div>未知组件</div>';
    }
  };

  if (!currentTemplate) {
    return <div className="course-editor loading">加载中...</div>;
  }

  return (
    <div className="course-editor">
      <div className="course-editor-header">
        <button className="btn btn-secondary" onClick={handleBack}>
          ← 返回
        </button>
        <h1>编辑课件: {currentTemplate.name}</h1>
        <div className="header-actions">
          {isDirty && <span className="dirty-indicator">● 未保存</span>}
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? '保存中...' : '保存'}
          </button>
          <button className="btn btn-success" onClick={handleExport}>
            导出HTML
          </button>
        </div>
      </div>

      <div className="course-editor-content">
        <div className="components-panel">
          <div className="panel-header">
            <h2>组件编辑</h2>
            <span className="component-count">{components.length} 个组件</span>
          </div>
          <div className="components-list">
            {components.map((component) => (
              <ComponentEditor key={component.id} component={component} />
            ))}
          </div>
        </div>

        <div className="preview-panel">
          <div className="panel-header">
            <h2>实时预览</h2>
          </div>
          <div className="preview-content">
            <iframe
              className="preview-iframe"
              title="Preview"
              sandbox="allow-scripts allow-same-origin"
              srcDoc={`
                <!DOCTYPE html>
                <html>
                  <head>
                    <meta charset="UTF-8">
                    <style>
                      body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
                      .rich-text-component { margin: 10px 0; padding: 10px; background: #f5f5f5; border-radius: 4px; }
                      .rich-text-list-component { margin: 10px 0; padding-left: 20px; }
                      .code-text-component { margin: 10px 0; padding: 15px; background: #2d2d2d; color: #f8f8f2; border-radius: 4px; overflow-x: auto; }
                      .algorithm-component { margin: 10px 0; padding: 20px; background: #e3f2fd; border-radius: 4px; text-align: center; }
                    </style>
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js"></script>
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-cpp.min.js"></script>
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-python.min.js"></script>
                    <link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css" rel="stylesheet" />
                  </head>
                  <body>${previewHtml}</body>
                </html>
              `}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseEditor;
