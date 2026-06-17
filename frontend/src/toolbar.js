// toolbar.js
// Horizontal top bar with clean icon cards

import { DraggableNode } from './draggableNode';
import { useStore } from './store';

const nodeList = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'api', label: 'API' },
  { type: 'conditional', label: 'Filter' },
  { type: 'math', label: 'Math' },
  { type: 'merge', label: 'Merge' },
  { type: 'note', label: 'Note' },
];

export const PipelineToolbar = ({ theme, onToggleTheme }) => {
  const clearAll = useStore(state => state.clearAll);
  const nodeCount = useStore(state => state.nodes.length);

  return (
    <div className="vs-toolbar">
      <div className="vs-toolbar-nodes">
        {nodeList.map(node => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
          />
        ))}
      </div>

      <div className="vs-toolbar-right">
        {nodeCount > 0 && <span className="vs-node-count">{nodeCount} nodes</span>}
        <button
          className="vs-theme-toggle"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button className="vs-clear-btn" onClick={clearAll}>
          Clear
        </button>
      </div>
    </div>
  );
};
