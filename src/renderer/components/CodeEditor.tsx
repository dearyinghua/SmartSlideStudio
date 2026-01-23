import React, { useEffect, useRef } from 'react';
import { EditorView } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { cpp } from '@codemirror/lang-cpp';
import { python } from '@codemirror/lang-python';
import { html } from '@codemirror/lang-html';
import { indentWithTab } from '@codemirror/commands';
import { keymap } from '@codemirror/view';
import { defaultKeymap } from '@codemirror/commands';
import { useTheme } from '@/renderer/components/theme-provider';

export type CodeLanguage = 'cpp' | 'python' | 'html';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: CodeLanguage;
  readOnly?: boolean;
  height?: string;
}

function CodeEditor({
  value,
  onChange,
  language = 'cpp',
  readOnly = false,
  height = '400px',
}: CodeEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const { theme } = useTheme();

  const getLanguageExtension = () => {
    switch (language) {
      case 'cpp':
        return cpp();
      case 'python':
        return python();
      case 'html':
        return html();
      default:
        return cpp();
    }
  };

  useEffect(() => {
    if (!editorRef.current) return;

    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const startState = EditorState.create({
      doc: value,
      extensions: [
        keymap.of([...defaultKeymap, indentWithTab]),
        getLanguageExtension(),
        isDark ? oneDark : [],
        EditorView.theme({
          '&': {
            height,
          },
          '.cm-scroller': {
            fontFamily: 'monospace',
            fontSize: '14px',
          },
          '.cm-content': {
            minHeight: height,
          },
          '.cm-placeholder': {
            color: 'hsl(var(--muted-foreground))',
          },
          '.cm-focused': {
            outline: 'none',
          },
        }),
        EditorView.lineWrapping,
        EditorState.readOnly.of(readOnly),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChange(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state: startState,
      parent: editorRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [height, onChange, readOnly, theme, value, language]);

  return (
    <div
      ref={editorRef}
      className="rounded-md border border-input overflow-hidden"
      style={{ height }}
    />
  );
}

export default CodeEditor;
