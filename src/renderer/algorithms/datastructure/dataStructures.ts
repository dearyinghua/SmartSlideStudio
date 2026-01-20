export interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export interface GraphNode {
  id: number;
  x: number;
  y: number;
}

export interface GraphEdge {
  from: number;
  to: number;
  weight?: number;
}

export function buildBinaryTree(values: number[]): TreeNode | null {
  if (values.length === 0) return null;

  const root: TreeNode = { value: values[0], left: null, right: null };

  for (let i = 1; i < values.length; i++) {
    insertNode(root, values[i]);
  }

  return root;
}

function insertNode(root: TreeNode, value: number): void {
  if (value < root.value) {
    if (root.left === null) {
      root.left = { value, left: null, right: null };
    } else {
      insertNode(root.left, value);
    }
  } else {
    if (root.right === null) {
      root.right = { value, left: null, right: null };
    } else {
      insertNode(root.right, value);
    }
  }
}

export function createLinkedList(values: number[]): number[][] {
  const nodes: number[][] = [];

  for (let i = 0; i < values.length; i++) {
    nodes.push([values[i], i < values.length - 1 ? values[i + 1] : null]);
  }

  return nodes;
}

export function createStack(values: number[]): number[] {
  return [...values];
}

export function createQueue(values: number[]): number[] {
  return [...values];
}

export function createGraph(nodeCount: number): {
  nodes: GraphNode[];
  edges: GraphEdge[];
} {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  const centerX = 300;
  const centerY = 200;
  const radius = 150;

  for (let i = 0; i < nodeCount; i++) {
    const angle = (2 * Math.PI * i) / nodeCount - Math.PI / 2;
    nodes.push({
      id: i,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    });
  }

  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      if (Math.random() > 0.5) {
        edges.push({
          from: i,
          to: j,
          weight: Math.floor(Math.random() * 10) + 1,
        });
      }
    }
  }

  return { nodes, edges };
}
