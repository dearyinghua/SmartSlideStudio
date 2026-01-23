import React, { useEffect, useRef, useState } from 'react';
import { EditorView } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { html } from '@codemirror/lang-html';
import { indentWithTab } from '@codemirror/commands';
import { keymap } from '@codemirror/view';
import { defaultKeymap } from '@codemirror/commands';
import { useTheme } from '@/renderer/components/theme-provider';
import { Button } from '@/renderer/components/ui/button';
import { Code, Type } from 'lucide-react';

export type EditorMode = 'source' | 'richtext';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
  height?: string;
}

function RichTextEditor({
  value,
  onChange,
  readOnly = false,
  height = '400px',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const { theme } = useTheme();
  const [mode, setMode] = useState<EditorMode>('source');

  useEffect(() => {
    if (!editorRef.current) return;

    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const startState = EditorState.create({
      doc: value,
      extensions: [
        keymap.of([...defaultKeymap, indentWithTab]),
        html(),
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
  }, [height, onChange, readOnly, theme, value]);

  useEffect(() => {
    if (viewRef.current && value !== viewRef.current.state.doc.toString()) {
      const transaction = viewRef.current.state.update({
        changes: {
          from: 0,
          to: viewRef.current.state.doc.length,
          insert: value,
        },
      });
      viewRef.current.dispatch(transaction);
    }
  }, [value]);

  return (
    <div className="w-full border border-input rounded-md overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-input bg-muted">
        <div className="flex items-center space-x-2">
          <Button
            variant={mode === 'source' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMode('source')}
          >
            <Code className="h-4 w-4 mr-2" />
            源码模式
          </Button>
          <Button
            variant={mode === 'richtext' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setMode('richtext')}
          >
            <Type className="h-4 w-4 mr-2" />
            富文本模式
          </Button>
        </div>
      </div>
      <div style={{ height }}>
        {mode === 'source' ? (
          <div ref={editorRef} className="h-full" />
        ) : (
          <div
            ref={previewRef}
            className="h-full p-4 overflow-auto bg-background"
            dangerouslySetInnerHTML={{ __html: value || '<p class="text-muted-foreground">请输入内容...</p>' }}
          />
        )}
      </div>
    </div>
  );
}

export default RichTextEditor;
