// noteNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.note || '');

  return (
    <BaseNode
      id={id}
      title="Note"
      icon="📌"
      inputs={[]}
      outputs={[]}
      headerColor="#92400e"
      minWidth={180}
    >
      <textarea
        className="vs-textarea"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a note..."
        rows={3}
        style={{ width: '100%' }}
      />
    </BaseNode>
  );
};
