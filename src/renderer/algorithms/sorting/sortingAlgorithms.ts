export interface AnimationStep {
  array: number[];
  comparisons?: number[];
  swaps?: [number, number];
  pivot?: number;
  sorted?: number[];
}

export function bubbleSort(array: number[], speed: number): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...arr],
        comparisons: [j, j + 1],
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({
          array: [...arr],
          swaps: [j, j + 1],
        });
      }
    }
    steps.push({
      array: [...arr],
      sorted: [n - i - 1],
    });
  }

  steps.push({
    array: [...arr],
    sorted: Array.from({ length: n }, (_, i) => i),
  });

  return steps;
}

export function quickSort(array: number[], speed: number): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...arr],
        comparisons: [j, high],
        pivot: high,
      });

      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({
          array: [...arr],
          swaps: [i, j],
          pivot: high,
        });
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    steps.push({
      array: [...arr],
      swaps: [i + 1, high],
      sorted: [i + 1],
    });

    return i + 1;
  }

  function quickSortHelper(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high);
      quickSortHelper(low, pi - 1);
      quickSortHelper(pi + 1, high);
    }
  }

  quickSortHelper(0, arr.length - 1);

  steps.push({
    array: [...arr],
    sorted: Array.from({ length: arr.length }, (_, i) => i),
  });

  return steps;
}

export function mergeSort(array: number[], speed: number): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];

  function merge(left: number, mid: number, right: number) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0,
      j = 0,
      k = left;

    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        array: [...arr],
        comparisons: [left + i, mid + 1 + j],
      });

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      steps.push({
        array: [...arr],
        swaps: [k, k],
      });
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      steps.push({
        array: [...arr],
        swaps: [k, k],
      });
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      steps.push({
        array: [...arr],
        swaps: [k, k],
      });
      j++;
      k++;
    }
  }

  function mergeSortHelper(left: number, right: number) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      mergeSortHelper(left, mid);
      mergeSortHelper(mid + 1, right);
      merge(left, mid, right);
    }
  }

  mergeSortHelper(0, arr.length - 1);

  steps.push({
    array: [...arr],
    sorted: Array.from({ length: arr.length }, (_, i) => i),
  });

  return steps;
}

export function heapSort(array: number[], speed: number): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...array];
  const n = arr.length;

  function heapify(size: number, root: number) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      steps.push({
        array: [...arr],
        comparisons: [largest, left],
      });
      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }

    if (right < size) {
      steps.push({
        array: [...arr],
        comparisons: [largest, right],
      });
      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      steps.push({
        array: [...arr],
        swaps: [root, largest],
      });
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    steps.push({
      array: [...arr],
      swaps: [0, i],
      sorted: [i],
    });
    heapify(i, 0);
  }

  steps.push({
    array: [...arr],
    sorted: Array.from({ length: n }, (_, i) => i),
  });

  return steps;
}
