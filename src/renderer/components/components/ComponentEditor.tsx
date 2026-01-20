import React from 'react';
import { Component } from '../../types/component';
import { useComponentStore } from '../../store/componentStore';
import { useEditorStore } from '../../store/editorStore';
import RichTextComponentEditor from './RichTextComponent';
import RichTextListComponentEditor from './RichTextListComponent';
import CodeTextComponentEditor from './CodeTextComponent';
import AlgorithmComponentEditor from './AlgorithmComponent';
import './ComponentEditor.css';

interface ComponentEditorProps {
  component: Component;
}

const ComponentEditor: React.FC<ComponentEditorProps> = ({ component }) => {
  const { updateComponent } = useComponentStore();
  const { setDirty } = useEditorStore();

  const handleDelete = () => {
    if (window.confirm('确定要删除这个组件吗？')) {
      useComponentStore.getState().deleteComponent(component.id);
      setDirty(true);
    }
  };

  const renderComponentEditor = () => {
    switch (component.type) {
      case 'richText':
        return <RichTextComponentEditor component={component} />;
      case 'richTextList':
        return <RichTextListComponentEditor component={component} />;
      case 'codeText':
        return <CodeTextComponentEditor component={component} />;
      case 'algorithm':
        return <AlgorithmComponentEditor component={component} />;
      default:
        return <div className="empty-state">未知组件类型</div>;
    }
  };

  return (
    <div className="component-editor">
      <div className="component-editor-header">
        <h3>{component.name}</h3>
        <button className="delete-btn" onClick={handleDelete}>
          删除
        </button>
      </div>
      <div className="component-editor-content">
        {renderComponentEditor()}
      </div>
    </div>
  );
};

export default ComponentEditor;
