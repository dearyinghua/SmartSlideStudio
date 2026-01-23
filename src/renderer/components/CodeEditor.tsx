import React from 'react';

interface SimpleEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  height?: string;
}

function SimpleEditor({
  value,
  onChange,
  placeholder = '请输入内容...',
  readOnly = false,
  height = '400px',
}: SimpleEditorProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      style={{
        width: '100%',
        height,
        padding: '1rem',
        border: '1px solid hsl(var(--border))',
        borderRadius: '0.5rem',
        backgroundColor: 'hsl(var(--background))',
        color: 'hsl(var(--foreground))',
        fontFamily: 'monospace',
        fontSize: '14px',
        resize: 'vertical',
      }}
    />
  );
}

export default SimpleEditor;
