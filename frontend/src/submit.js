// submit.js
// Animated result panel instead of browser alert

import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [closing, setClosing] = useState(false);

  const handleSubmit = async () => {
    const { nodes, edges } = useStore.getState();
    setIsSubmitting(true);

    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) throw new Error(`Server: ${res.status}`);

      const data = await res.json();
      setResult(data);
      setClosing(false);
      setShowResult(true);
    } catch (err) {
      setResult({ error: true, message: 'Could not reach backend.\nMake sure server is running on port 8000.' });
      setClosing(false);
      setShowResult(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeResult = () => {
    setClosing(true);
    setTimeout(() => {
      setShowResult(false);
      setClosing(false);
    }, 280);
  };

  return (
    <>
      <div className="vs-submit-wrapper">
        <button
          className={`vs-submit-btn ${isSubmitting ? 'pressing' : ''}`}
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Analyzing…' : 'Submit Pipeline'}
        </button>
      </div>

      {showResult && result && (
        <div className="vs-result-overlay">
          <div className={`vs-result-panel ${closing ? 'closing' : ''}`}>
            <button className="vs-result-close" onClick={closeResult}>✕</button>

            {result.error ? (
              <>
                <div className="vs-result-icon">⚠️</div>
                <h3 className="vs-result-title">Connection Error</h3>
                <p className="vs-result-desc">{result.message}</p>
              </>
            ) : (
              <>
                <div className="vs-result-icon">{result.is_dag ? '✅' : '⚠️'}</div>
                <h3 className="vs-result-title">Pipeline Analysis</h3>
                <div className="vs-result-grid">
                  <div className="vs-result-item">
                    <span className="vs-result-value">{result.num_nodes}</span>
                    <span className="vs-result-label">Nodes</span>
                  </div>
                  <div className="vs-result-item">
                    <span className="vs-result-value">{result.num_edges}</span>
                    <span className="vs-result-label">Edges</span>
                  </div>
                  <div className="vs-result-item">
                    <span className={`vs-result-value ${result.is_dag ? 'success' : 'warning'}`}>
                      {result.is_dag ? 'Yes' : 'No'}
                    </span>
                    <span className="vs-result-label">Is DAG</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};
