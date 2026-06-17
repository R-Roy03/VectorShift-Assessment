// mergeNode.js

import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      icon="🔗"
      inputs={[
        { id: 'a', label: 'Input A' },
        { id: 'b', label: 'Input B' },
        { id: 'c', label: 'Input C' },
      ]}
      outputs={[{ id: 'merged', label: 'Merged Output' }]}
      headerColor="#4338ca"
    >
      <p className="vs-hint">
        Merges multiple inputs into one stream.
      </p>
    </BaseNode>
  );
};
