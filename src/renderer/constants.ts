export const PLACEHOLDER_REGEX =
  /<(RichText|RichTextList|CodeText|Algorithm)\s+name="([^"]+)"/g;

export const COMPONENT_TYPES = [
  { id: 'richText', name: '富文本', icon: '📝' },
  { id: 'richTextList', name: '文本列表', icon: '📋' },
  { id: 'codeText', name: '代码', icon: '💻' },
  { id: 'algorithm', name: '算法动画', icon: '🎬' },
];

export const CODE_LANGUAGES = [
  { id: 'cpp', name: 'C++' },
  { id: 'python', name: 'Python' },
];

export const CODE_THEMES = [
  { id: 'dark', name: '暗色主题' },
  { id: 'light', name: '亮色主题' },
];

export const ALGORITHMS = {
  sorting: [
    { id: 'bubbleSort', name: '冒泡排序', category: 'sorting' },
    { id: 'quickSort', name: '快速排序', category: 'sorting' },
    { id: 'mergeSort', name: '归并排序', category: 'sorting' },
    { id: 'heapSort', name: '堆排序', category: 'sorting' },
  ],
  datastructure: [
    { id: 'binaryTree', name: '二叉树', category: 'datastructure' },
    { id: 'linkedList', name: '链表', category: 'datastructure' },
    { id: 'stack', name: '栈', category: 'datastructure' },
    { id: 'queue', name: '队列', category: 'datastructure' },
    { id: 'graph', name: '图', category: 'datastructure' },
  ],
  pathfinding: [
    { id: 'bfs', name: '广度优先搜索', category: 'pathfinding' },
    { id: 'dfs', name: '深度优先搜索', category: 'pathfinding' },
    { id: 'dijkstra', name: 'Dijkstra算法', category: 'pathfinding' },
    { id: 'astar', name: 'A*算法', category: 'pathfinding' },
  ],
};
