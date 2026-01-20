export interface PathStep {
  visited: number[];
  current: number;
  path?: number[];
  frontier?: number[];
}

export function bfs(
  nodeCount: number,
  startNode: number,
  targetNode?: number,
): PathStep[] {
  const steps: PathStep[] = [];
  const visited: boolean[] = new Array(nodeCount).fill(false);
  const queue: number[] = [startNode];
  const parent: number[] = new Array(nodeCount).fill(-1);

  visited[startNode] = true;

  while (queue.length > 0) {
    const current = queue.shift()!;

    steps.push({
      visited: visited.map((v, i) => (v ? i : -1)).filter((i) => i !== -1),
      current,
      frontier: [...queue],
    });

    if (targetNode !== undefined && current === targetNode) {
      const path = reconstructPath(parent, startNode, targetNode);
      steps.push({
        visited: visited.map((v, i) => (v ? i : -1)).filter((i) => i !== -1),
        current,
        path,
      });
      break;
    }

    for (let i = 0; i < nodeCount; i++) {
      if (!visited[i] && isConnected(current, i, nodeCount)) {
        visited[i] = true;
        parent[i] = current;
        queue.push(i);
      }
    }
  }

  return steps;
}

export function dfs(
  nodeCount: number,
  startNode: number,
  targetNode?: number,
): PathStep[] {
  const steps: PathStep[] = [];
  const visited: boolean[] = new Array(nodeCount).fill(false);
  const stack: number[] = [startNode];
  const parent: number[] = new Array(nodeCount).fill(-1);

  while (stack.length > 0) {
    const current = stack.pop()!;

    if (visited[current]) continue;

    visited[current] = true;

    steps.push({
      visited: visited.map((v, i) => (v ? i : -1)).filter((i) => i !== -1),
      current,
      frontier: [...stack],
    });

    if (targetNode !== undefined && current === targetNode) {
      const path = reconstructPath(parent, startNode, targetNode);
      steps.push({
        visited: visited.map((v, i) => (v ? i : -1)).filter((i) => i !== -1),
        current,
        path,
      });
      break;
    }

    for (let i = nodeCount - 1; i >= 0; i--) {
      if (!visited[i] && isConnected(current, i, nodeCount)) {
        parent[i] = current;
        stack.push(i);
      }
    }
  }

  return steps;
}

export function dijkstra(
  nodeCount: number,
  startNode: number,
  targetNode: number,
): PathStep[] {
  const steps: PathStep[] = [];
  const distances: number[] = new Array(nodeCount).fill(Infinity);
  const visited: boolean[] = new Array(nodeCount).fill(false);
  const parent: number[] = new Array(nodeCount).fill(-1);
  distances[startNode] = 0;

  for (let i = 0; i < nodeCount; i++) {
    let minDist = Infinity;
    let current = -1;

    for (let j = 0; j < nodeCount; j++) {
      if (!visited[j] && distances[j] < minDist) {
        minDist = distances[j];
        current = j;
      }
    }

    if (current === -1) break;

    visited[current] = true;

    steps.push({
      visited: visited.map((v, i) => (v ? i : -1)).filter((i) => i !== -1),
      current,
      path: reconstructPath(parent, startNode, current),
    });

    if (current === targetNode) break;

    for (let j = 0; j < nodeCount; j++) {
      if (!visited[j] && isConnected(current, j, nodeCount)) {
        const weight = getEdgeWeight(current, j);
        const newDist = distances[current] + weight;

        if (newDist < distances[j]) {
          distances[j] = newDist;
          parent[j] = current;
        }
      }
    }
  }

  return steps;
}

export function astar(
  nodeCount: number,
  startNode: number,
  targetNode: number,
): PathStep[] {
  const steps: PathStep[] = [];
  const gScore: number[] = new Array(nodeCount).fill(Infinity);
  const fScore: number[] = new Array(nodeCount).fill(Infinity);
  const visited: boolean[] = new Array(nodeCount).fill(false);
  const parent: number[] = new Array(nodeCount).fill(-1);
  const openSet: number[] = [startNode];

  gScore[startNode] = 0;
  fScore[startNode] = heuristic(startNode, targetNode);

  while (openSet.length > 0) {
    let current = openSet[0];
    let lowestF = fScore[current];

    for (let i = 1; i < openSet.length; i++) {
      if (fScore[openSet[i]] < lowestF) {
        lowestF = fScore[openSet[i]];
        current = openSet[i];
      }
    }

    openSet.splice(openSet.indexOf(current), 1);
    visited[current] = true;

    steps.push({
      visited: visited.map((v, i) => (v ? i : -1)).filter((i) => i !== -1),
      current,
      frontier: [...openSet],
    });

    if (current === targetNode) {
      const path = reconstructPath(parent, startNode, targetNode);
      steps.push({
        visited: visited.map((v, i) => (v ? i : -1)).filter((i) => i !== -1),
        current,
        path,
      });
      break;
    }

    for (let neighbor = 0; neighbor < nodeCount; neighbor++) {
      if (!visited[neighbor] && isConnected(current, neighbor, nodeCount)) {
        const tentativeG = gScore[current] + getEdgeWeight(current, neighbor);

        if (tentativeG < gScore[neighbor]) {
          parent[neighbor] = current;
          gScore[neighbor] = tentativeG;
          fScore[neighbor] = gScore[neighbor] + heuristic(neighbor, targetNode);

          if (!openSet.includes(neighbor)) {
            openSet.push(neighbor);
          }
        }
      }
    }
  }

  return steps;
}

function reconstructPath(
  parent: number[],
  start: number,
  end: number,
): number[] {
  const path: number[] = [];
  let current = end;

  while (current !== -1) {
    path.unshift(current);
    current = parent[current];
  }

  return path;
}

function isConnected(from: number, to: number, nodeCount: number): boolean {
  return (
    Math.abs(from - to) === 1 ||
    (from === 0 && to === nodeCount - 1) ||
    (to === 0 && from === nodeCount - 1)
  );
}

function getEdgeWeight(from: number, to: number): number {
  return Math.floor(Math.random() * 10) + 1;
}

function heuristic(from: number, to: number): number {
  return Math.abs(from - to);
}
