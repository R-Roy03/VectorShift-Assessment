// textNode.js
// supports auto-resize + dynamic variable handles

import { useState, useRef, useEffect, useMemo } from 'react';
import { BaseNode } from './BaseNode';

const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // auto-resize the textarea when text changes
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  }, [currText]);

  // calculate a reasonable width based on longest line
  const dynamicWidth = useMemo(() => {
    const lines = currText.split('\n');
    const longest = Math.max(...lines.map(l => l.length));
    const calc = longest * 8 + 24; // rough char width + padding
    return Math.min(Math.max(calc, 160), 500);
  }, [currText]);

  // extract unique variable names from text
  const variables = useMemo(() => {
    const found = [];
    let match;
    // reset regex state
    const re = new RegExp(VAR_REGEX.source, 'g');
    while ((match = re.exec(currText)) !== null) {
      if (!found.includes(match[1])) {
        found.push(match[1]);
      }
    }
    return found;
  }, [currText]);

  // build dynamic handles for the detected variables
  const dynHandles = variables.map(v => ({
    id: `var-${v}`,
    label: v,
  }));

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="📝"
      outputs={[{ id: 'output', label: 'Output' }]}
      headerColor="#0ea5e9"
      dynamicHandles={dynHandles}
      minWidth={dynamicWidth}
    >
      <label className="vs-label">Text</label>
      <textarea
        ref={textareaRef}
        className="vs-textarea"
        value={currText}
        onChange={e => setCurrText(e.target.value)}
        placeholder="Type here... use {{variable}} for inputs"
        rows={2}
        style={{ width: '100%' }}
      />
    </BaseNode>
  );
};
