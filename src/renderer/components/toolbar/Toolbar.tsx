import React, { useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { useTemplateStore } from '../../store/templateStore';
import { useComponentStore } from '../../store/componentStore';
import { generateHTML } from '../../utils/htmlGenerator';

const Toolbar: React.FC = () => {
  const { currentProject, isDirty, setDirty } = useEditorStore();
  const { currentTemplate } = useTemplateStore();
  const { components } = useComponentStore();
  const [isSaving, setIsSaving] = useState(false);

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

  const handlePreview = () => {
    useEditorStore.getState().setPreviewMode(true);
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

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <h1 className="toolbar-title">SmartSlide Studio</h1>
        {currentProject && (
          <span className="project-name">{currentProject.metadata.name}</span>
        )}
      </div>

      <div className="toolbar-right">
        {isDirty && <span className="dirty-indicator">● 未保存</span>}
        <button
          className="toolbar-btn"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? '保存中...' : '保存'}
        </button>
        <button className="toolbar-btn" onClick={handlePreview}>
          预览
        </button>
        <button className="toolbar-btn" onClick={handleExport}>
          导出HTML
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
