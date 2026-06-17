// CustomCursor.js
// Light purple glassy circle | White hand cursors | I-beam for text
// Ref-based positioning for GPU smoothness

import { useState, useEffect, useRef, useCallback } from 'react';

const IBeam = () => (
  <svg className="cursor-ibeam" width="10" height="16" viewBox="0 0 10 16" fill="none"
    stroke="white" strokeWidth="1.5" strokeLinecap="round"
    style={{ transform: 'translate(-50%, -50%)', filter: 'drop-shadow(0 0 3px rgba(139,92,246,0.4))' }}>
    <path d="M3 1h4M3 15h4M5 1v14" />
  </svg>
);

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [type, setType] = useState('dot');
  const [pressing, setPressing] = useState(false);
  const typeRef = useRef('dot');
  const pressRef = useRef(false);
  const movedRef = useRef(false);

  const onMove = useCallback((e) => {
    const el = cursorRef.current;
    if (el) {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }
    if (pressRef.current && typeRef.current === 'grab' && !movedRef.current) {
      movedRef.current = true;
      typeRef.current = 'grabbing';
      setType('grabbing');
    }
  }, []);

  const getTypeFromElement = useCallback((el) => {
    if (!el || !el.closest) return 'dot';
    // 1) text inputs — I-beam
    if (
      el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' ||
      el.closest('input') || el.closest('textarea') || el.closest('select')
    ) return 'text';
    // 2) handles — connect dot (BEFORE node check)
    if (el.closest('.vs-handle') || el.closest('.react-flow__handle')) return 'connect';
    // 3) draggable items
    if (el.closest('.vs-draggable-node') || el.closest('.react-flow__node')) return 'point';
    return 'dot';
  }, []);

  useEffect(() => {
    const onDown = (e) => {
      pressRef.current = true;
      movedRef.current = false;
      setPressing(true);

      const hoveredType = getTypeFromElement(e.target);
      if (hoveredType === 'point') {
        typeRef.current = 'grab';
        setType('grab');
      }
    };

    const onUp = () => {
      pressRef.current = false;
      movedRef.current = false;
      setPressing(false);
      typeRef.current = 'dot';
      setType('dot');
    };

    const onOver = (e) => {
      if (pressRef.current && (typeRef.current === 'grab' || typeRef.current === 'grabbing')) return;
      const newType = getTypeFromElement(e.target);
      if (newType !== typeRef.current) {
        typeRef.current = newType;
        setType(newType);
      }
    };

    const onOut = (e) => {
      if (pressRef.current) return;
      const newType = getTypeFromElement(e.relatedTarget);
      if (newType !== typeRef.current) {
        typeRef.current = newType;
        setType(newType);
      }
    };

    const onBlur = () => {
      pressRef.current = false;
      movedRef.current = false;
      setPressing(false);
      typeRef.current = 'dot';
      setType('dot');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });
    window.addEventListener('blur', onBlur);
    document.addEventListener('mouseleave', onBlur);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('mouseleave', onBlur);
    };
  }, [onMove, getTypeFromElement]);

  return (
    <div className="custom-cursor" ref={cursorRef}>
      {/* default — light purple glassy circle */}
      {type === 'dot' && (
        <div className={`cursor-dot ${pressing ? 'pressing' : ''}`} />
      )}

      {/* connection handle hover — larger purple glow */}
      {type === 'connect' && (
        <div className="cursor-dot connecting" />
      )}

      {/* text editing — I-beam */}
      {type === 'text' && <IBeam />}

      {/* pointing — hover on draggable (WHITE hand) */}
      {type === 'point' && (
        <div className="cursor-hand-wrap">
          <span>☝️</span>
        </div>
      )}

      {/* open hand — mousedown (WHITE) */}
      {type === 'grab' && (
        <div className="cursor-hand-wrap">
          <span>🖐️</span>
        </div>
      )}

      {/* fist — dragging (WHITE) */}
      {type === 'grabbing' && (
        <div className="cursor-hand-wrap grabbing">
          <span>✊</span>
        </div>
      )}
    </div>
  );
};
