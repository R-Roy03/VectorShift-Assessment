// draggableNode.js
// Vertical card with clean SVG icon + label

import { NodeIcons } from './nodeIcons';

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="vs-draggable-node"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="vs-draggable-icon">
        {NodeIcons[type] || '⚙️'}
      </span>
      <span className="vs-draggable-label">{label}</span>
    </div>
  );
};