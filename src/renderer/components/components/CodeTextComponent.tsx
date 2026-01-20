import React, { useState } from 'react';
import { CodeTextComponent } from '../../types/component';
import { useComponentStore } from '../../store/componentStore';
import { useEditorStore } from '../../store/editorStore';
import { CODE_LANGUAGES, CODE_THEMES } from '../../constants';

interface CodeTextComponentEditorProps {
  component: CodeTextComponent;
}

const CodeTextComponentEditor: React.FC<CodeTextComponentEditorProps> = ({ component }) => {
  const { updateComponent } = useComponentStore();
  const { setDirty } = useEditorStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(component.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      alert('复制失败');
    }
  };

  const handleLanguageChange = (language: 'cpp' | 'python') => {
    updateComponent(component.id, { language });
    setDirty(true);
  };

  const handleThemeChange = (theme: 'dark' | 'light') => {
    updateComponent(component.id, { theme });
    setDirty(true);
  };

  const handleCodeChange = (code: string) => {
    updateComponent(component.id, { code });
    setDirty(true);
  };

  const getThemeClass = () => {
    return component.theme === 'dark' ? 'prism-tomorrow' : 'prism';
  };

  const getPreviewHTML = () => {
    const language = component.language === 'cpp' ? 'cpp' : 'python';
    const Prism = (window as any).Prism;
    if (!Prism || !Prism.languages[language]) {
      return component.code || '// 空代码';
    }
    return Prism.highlight(component.code || '// 空代码', Prism.languages[language], language);
  };

  return (
    <div className="code-text-component-editor">
      <div className="form-group">
        <label>组件ID</label>
        <input type="text" value={component.id} disabled />
      </div>

      <div className="form-group">
        <label>编程语言</label>
        <select
          value={component.language}
          onChange={(e) => handleLanguageChange(e.target.value as 'cpp' | 'python')}
        >
          {CODE_LANGUAGES.map(lang => (
            <option key={lang.id} value={lang.id}>{lang.name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>主题</label>
        <select
          value={component.theme}
          onChange={(e) => handleThemeChange(e.target.value as 'dark' | 'light')}
        >
          {CODE_THEMES.map(theme => (
            <option key={theme.id} value={theme.id}>{theme.name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>代码内容</label>
        <textarea
          value={component.code}
          onChange={(e) => handleCodeChange(e.target.value)}
          placeholder="// 在这里粘贴代码..."
          className="code-textarea"
        />
      </div>

      <div className="form-group">
        <label>预览</label>
        <div className="code-preview">
          <button
            className="copy-btn"
            onClick={handleCopy}
          >
            {copied ? '已复制!' : '复制代码'}
          </button>
          <pre className={getThemeClass()}>
            <code
              className={`language-${component.language}`}
              dangerouslySetInnerHTML={{ __html: getPreviewHTML() }}
            />
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeTextComponentEditor;
