// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="📤"
      inputs={[{ id: 'value', label: 'Value' }]}
      headerColor="#059669"
    >
      <label className="vs-label">Name</label>
      <input
        className="vs-input"
        type="text"
        value={currName}
        onChange={e => setCurrName(e.target.value)}
      />
      <label className="vs-label">Type</label>
      <select
        className="vs-select"
        value={outputType}
        onChange={e => setOutputType(e.target.value)}
      >
        <option value="Text">Text</option>
        <option value="Image">Image</option>
        <option value="File">File</option>
      </select>
    </BaseNode>
  );
};
