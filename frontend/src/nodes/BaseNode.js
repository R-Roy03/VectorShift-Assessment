// BaseNode.js
// shared wrapper — handle labels positioned outside node for zero overlap

import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

function getHandleTop(index, total) {
  if (total === 1) return '50%';
  return `${((index + 1) / (total + 1)) * 100}%`;
}

export const BaseNode = ({
  id,
  title,
  icon = '⚙️',
  inputs = [],
  outputs = [],
  headerColor,
  children,
  minWidth = 220,
  dynamicHandles = [],
}) => {
  const bgColor = headerColor || '#6366f1';
  const removeNode = useStore(state => state.removeNode);

  const handleDelete = (e) => {
    e.stopPropagation();
    if (removeNode) removeNode(id);
  };

  return (
    <div className="vs-node" style={{ minWidth }}>
      {/* delete button */}
      <button className="vs-node-delete" onClick={handleDelete} title="Delete node">
        ✕
      </button>

      {/* input handles with labels */}
      {inputs.map((input, i) => (
        <div key={`in-${input.id}`}>
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            className="vs-handle vs-handle-input"
            style={{ top: getHandleTop(i, inputs.length) }}
          />
          {input.label && (
            <span
              className="vs-handle-label vs-handle-label-left"
              style={{ top: getHandleTop(i, inputs.length) }}
            >
              {input.label}
            </span>
          )}
        </div>
      ))}

      {/* dynamic handles from text node variables */}
      {dynamicHandles.map((h, i) => (
        <div key={`dyn-${h.id}`}>
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${h.id}`}
            className="vs-handle vs-handle-input"
            style={{ top: getHandleTop(i, dynamicHandles.length) }}
          />
          <span
            className="vs-var-label"
            style={{ top: getHandleTop(i, dynamicHandles.length) }}
          >
            {h.label}
          </span>
        </div>
      ))}

      {/* header */}
      <div className="vs-node-header" style={{ background: bgColor }}>
        <span className="vs-node-icon">{icon}</span>
        <span className="vs-node-title">{title}</span>
      </div>

      {/* body */}
      <div className="vs-node-body">
        <div className="vs-node-content">
          {children}
        </div>
      </div>

      {/* output handles with labels */}
      {outputs.map((output, i) => (
        <div key={`out-${output.id}`}>
          <Handle
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            className="vs-handle vs-handle-output"
            style={{ top: getHandleTop(i, outputs.length) }}
          />
          {output.label && (
            <span
              className="vs-handle-label vs-handle-label-right"
              style={{ top: getHandleTop(i, outputs.length) }}
            >
              {output.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};
