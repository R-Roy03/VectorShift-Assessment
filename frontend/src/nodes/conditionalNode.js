// conditionalNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ConditionalNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');

  return (
    <BaseNode
      id={id}
      title="Conditional"
      icon="🔀"
      inputs={[{ id: 'input', label: 'Input' }]}
      outputs={[
        { id: 'true_branch', label: 'If True' },
        { id: 'false_branch', label: 'If False' },
      ]}
      headerColor="#c2410c"
    >
      <label className="vs-label">Condition</label>
      <input
        className="vs-input"
        type="text"
        value={condition}
        onChange={e => setCondition(e.target.value)}
        placeholder="e.g. value > 10"
      />
    </BaseNode>
  );
};
