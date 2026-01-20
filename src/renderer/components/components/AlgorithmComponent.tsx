import React from 'react';
import { AlgorithmComponent } from '../../types/component';
import { useComponentStore } from '../../store/componentStore';
import { useEditorStore } from '../../store/editorStore';
import { ALGORITHMS } from '../../constants';

interface AlgorithmComponentEditorProps {
  component: AlgorithmComponent;
}

const AlgorithmComponentEditor: React.FC<AlgorithmComponentEditorProps> = ({ component }) => {
  const { updateComponent } = useComponentStore();
  const { setDirty } = useEditorStore();

  const handleAlgorithmChange = (algorithm: string) => {
    updateComponent(component.id, { algorithm });
    setDirty(true);
  };

  const handleParameterChange = (key: string, value: any) => {
    updateComponent(component.id, {
      parameters: { ...component.parameters, [key]: value }
    });
    setDirty(true);
  };

  const allAlgorithms = [
    ...ALGORITHMS.sorting,
    ...ALGORITHMS.datastructure,
    ...ALGORITHMS.pathfinding,
  ];

  const selectedAlgorithm = allAlgorithms.find(a => a.id === component.algorithm);

  const renderParameterInputs = () => {
    if (!selectedAlgorithm) return null;

    switch (selectedAlgorithm.category) {
      case 'sorting':
        return (
          <div className="form-group">
            <label>数组大小</label>
            <input
              type="number"
              value={component.parameters.arraySize || 10}
              onChange={(e) => handleParameterChange('arraySize', parseInt(e.target.value))}
              min="5"
              max="50"
            />
          </div>
        );
      case 'datastructure':
        return (
          <>
            <div className="form-group">
              <label>节点数量</label>
              <input
                type="number"
                value={component.parameters.nodeCount || 5}
                onChange={(e) => handleParameterChange('nodeCount', parseInt(e.target.value))}
                min="3"
                max="20"
              />
            </div>
          </>
        );
      case 'pathfinding':
        return (
          <>
            <div className="form-group">
              <label>网格大小</label>
              <input
                type="number"
                value={component.parameters.gridSize || 20}
                onChange={(e) => handleParameterChange('gridSize', parseInt(e.target.value))}
                min="10"
                max="50"
              />
            </div>
            <div className="form-group">
              <label>障碍物密度</label>
              <input
                type="range"
                value={component.parameters.obstacleDensity || 0.3}
                onChange={(e) => handleParameterChange('obstacleDensity', parseFloat(e.target.value))}
                min="0"
                max="1"
                step="0.1"
              />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="algorithm-component-editor">
      <div className="form-group">
        <label>组件ID</label>
        <input type="text" value={component.id} disabled />
      </div>

      <div className="form-group">
        <label>算法类型</label>
        <select
          value={component.algorithm}
          onChange={(e) => handleAlgorithmChange(e.target.value)}
        >
          <optgroup label="排序算法">
            {ALGORITHMS.sorting.map(alg => (
              <option key={alg.id} value={alg.id}>{alg.name}</option>
            ))}
          </optgroup>
          <optgroup label="数据结构">
            {ALGORITHMS.datastructure.map(alg => (
              <option key={alg.id} value={alg.id}>{alg.name}</option>
            ))}
          </optgroup>
          <optgroup label="路径查找">
            {ALGORITHMS.pathfinding.map(alg => (
              <option key={alg.id} value={alg.id}>{alg.name}</option>
            ))}
          </optgroup>
        </select>
      </div>

      {renderParameterInputs()}

      <div className="form-group">
        <label>预览</label>
        <div className="algorithm-preview">
          <div className="algorithm-info">
            <span className="algorithm-name">{selectedAlgorithm?.name}</span>
            <span className="algorithm-category">{selectedAlgorithm?.category}</span>
          </div>
          <div className="algorithm-placeholder">
            🎬 算法动画预览区域
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmComponentEditor;
