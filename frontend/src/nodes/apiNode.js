// apiNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || '');

  return (
    <BaseNode
      id={id}
      title="API Request"
      icon="🌐"
      inputs={[
        { id: 'body', label: 'Body' },
        { id: 'headers', label: 'Headers' },
      ]}
      outputs={[
        { id: 'response', label: 'Response' },
        { id: 'status', label: 'Status' },
      ]}
      headerColor="#0369a1"
    >
      <label className="vs-label">Method</label>
      <select
        className="vs-select"
        value={method}
        onChange={e => setMethod(e.target.value)}
      >
        <option value="GET">GET</option>
        <option value="POST">POST</option>
        <option value="PUT">PUT</option>
        <option value="DELETE">DELETE</option>
      </select>
      <label className="vs-label">URL</label>
      <input
        className="vs-input"
        type="text"
        value={url}
        onChange={e => setUrl(e.target.value)}
        placeholder="https://api.example.com"
      />
    </BaseNode>
  );
};
