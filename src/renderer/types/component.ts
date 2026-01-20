export type ComponentType =
  | 'richText'
  | 'richTextList'
  | 'codeText'
  | 'algorithm';

export interface BaseComponent {
  id: string;
  type: ComponentType;
  name: string;
  styles?: Record<string, any>;
}

export interface RichTextComponent extends BaseComponent {
  type: 'richText';
  content: string;
}

export interface RichTextListItem {
  id: string;
  content: string;
}

export interface RichTextListComponent extends BaseComponent {
  type: 'richTextList';
  items: RichTextListItem[];
}

export type CodeLanguage = 'cpp' | 'python';

export interface CodeTextComponent extends BaseComponent {
  type: 'codeText';
  language: CodeLanguage;
  code: string;
  theme: 'dark' | 'light';
}

export type AlgorithmType =
  | 'bubbleSort'
  | 'quickSort'
  | 'mergeSort'
  | 'heapSort'
  | 'binaryTree'
  | 'linkedList'
  | 'stack'
  | 'queue'
  | 'graph'
  | 'bfs'
  | 'dfs'
  | 'dijkstra'
  | 'astar';

export interface AlgorithmComponent extends BaseComponent {
  type: 'algorithm';
  algorithm: AlgorithmType;
  parameters: Record<string, any>;
  animationSpeed?: number;
}

export type Component =
  | RichTextComponent
  | RichTextListComponent
  | CodeTextComponent
  | AlgorithmComponent;
