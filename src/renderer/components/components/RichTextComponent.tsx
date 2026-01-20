import React from 'react';
import { RichTextComponent } from '../../types/component';
import { useComponentStore } from '../../store/componentStore';
import { useEditorStore } from '../../store/editorStore';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface RichTextComponentEditorProps {
  component: RichTextComponent;
}

const RichTextComponentEditor: React.FC<RichTextComponentEditorProps> = ({ component }) => {
  const { updateComponent } = useComponentStore();
  const { setDirty } = useEditorStore();

  const handleContentChange = (content: string) => {
    updateComponent(component.id, { content });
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
    <div className="rich-text-component-editor">
      <div className="form-group">
        <label>组件ID</label>
        <input type="text" value={component.id} disabled />
      </div>
      <div className="form-group">
        <label>文本内容</label>
        <ReactQuill
          theme="snow"
          value={component.content}
          onChange={handleContentChange}
          modules={modules}
          placeholder="输入文本内容..."
        />
      </div>
    </div>
  );
};

export default RichTextComponentEditor;
