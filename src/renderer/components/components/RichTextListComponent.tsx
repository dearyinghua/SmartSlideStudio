import React from 'react';
import { RichTextListComponent } from '../../types/component';
import { useComponentStore } from '../../store/componentStore';
import { useEditorStore } from '../../store/editorStore';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface RichTextListComponentEditorProps {
  component: RichTextListComponent;
}

const RichTextListComponentEditor: React.FC<RichTextListComponentEditorProps> = ({ component }) => {
  const { updateComponent } = useComponentStore();
  const { setDirty } = useEditorStore();

  const handleAddItem = () => {
    const newItem = {
      id: `${component.id}-item-${Date.now()}`,
      content: ''
    };
    updateComponent(component.id, {
      items: [...(component.items || []), newItem]
    });
    setDirty(true);
  };

  const handleRemoveItem = (itemId: string) => {
    updateComponent(component.id, {
      items: (component.items || []).filter(item => item.id !== itemId)
    });
    setDirty(true);
  };

  const handleItemChange = (itemId: string, content: string) => {
    updateComponent(component.id, {
      items: (component.items || []).map(item =>
        item.id === itemId ? { ...item, content } : item
      )
    });
    setDirty(true);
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
    <div className="rich-text-list-component-editor">
      <div className="form-group">
        <label>组件ID</label>
        <input type="text" value={component.id} disabled />
      </div>
      <div className="form-group">
        <label>列表项</label>
        {(component.items || []).map((item, index) => (
          <div key={item.id} className="list-item">
            <div className="list-item-header">
              <span className="list-item-number">#{index + 1}</span>
              <button
                className="remove-item-btn"
                onClick={() => handleRemoveItem(item.id)}
              >
                删除
              </button>
            </div>
            <ReactQuill
              theme="snow"
              value={item.content}
              onChange={(content) => handleItemChange(item.id, content)}
              modules={modules}
              placeholder="输入列表项内容..."
            />
          </div>
        ))}
        <button className="add-item-btn" onClick={handleAddItem}>
          + 添加列表项
        </button>
      </div>
    </div>
  );
};

export default RichTextListComponentEditor;
