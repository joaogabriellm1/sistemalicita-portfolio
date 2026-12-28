import { useEffect, useId, useRef } from 'react';
import { createLayerStack, getFocusableElements, tabWrapTarget } from './modal-utils.js';

const layers = createLayerStack();

export function Modal({ title, children, onClose, footer, className = '' }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  const titleId = useId();
  closeRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const entry = { onClose: () => closeRef.current?.() };
    const removeLayer = layers.add(entry.onClose);
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && layers.isTop(entry)) {
        event.preventDefault();
        layers.closeTop();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const first = getFocusableElements(dialogRef.current)[0];
    first?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      removeLayer();
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  const onDialogKeyDown = (event) => {
    const next = tabWrapTarget(event, getFocusableElements(dialogRef.current), document.activeElement);
    next?.focus();
  };

  return (
    <div className="dialog-backdrop">
      <section
        ref={dialogRef}
        className={`dialog-card ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onDialogKeyDown}
        tabIndex={-1}
      >
        <header className="dialog-header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close dialog">×</button>
        </header>
        <div className="dialog-body">{children}</div>
        {footer ? <footer className="dialog-footer">{footer}</footer> : null}
      </section>
    </div>
  );
}
