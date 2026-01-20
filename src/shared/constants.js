"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ALGORITHMS = exports.CODE_THEMES = exports.CODE_LANGUAGES = exports.COMPONENT_TYPES = exports.PLACEHOLDER_REGEX = void 0;
exports.PLACEHOLDER_REGEX = /\{\{component:([^}]+)\}\}/g;
exports.COMPONENT_TYPES = [
    { id: 'text', name: '文本', icon: '📝' },
    { id: 'textList', name: '文本列表', icon: '📋' },
    { id: 'code', name: '代码', icon: '💻' },
    { id: 'algorithm', name: '算法动画', icon: '🎬' },
];
exports.CODE_LANGUAGES = [
    { id: 'cpp', name: 'C++' },
    { id: 'python', name: 'Python' },
];
exports.CODE_THEMES = [
    { id: 'dark', name: '暗色主题' },
    { id: 'light', name: '亮色主题' },
];
exports.ALGORITHMS = {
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
