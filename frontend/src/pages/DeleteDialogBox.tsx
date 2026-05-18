import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface DeleteDialogBoxProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
  title?: string;
  description?: string;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  .ddb-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(22, 22, 19, 0.45);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1300;
    padding: 24px;
    animation: ddb-fade-in .2s ease both;
  }

  @keyframes ddb-fade-in {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .ddb-panel {
    font-family: 'DM Sans', sans-serif;
    background: #fff;
    border-radius: 20px;
    padding: 32px 28px 24px;
    width: 100%;
    max-width: 400px;
    box-shadow: 0 8px 40px rgba(0,0,0,.14);
    animation: ddb-rise .25s cubic-bezier(.22,.61,.36,1) both;
  }

  @keyframes ddb-rise {
    from { opacity: 0; transform: translateY(12px) scale(.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .ddb-icon {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: #fff5f5;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
  }

  .ddb-icon svg {
    width: 22px;
    height: 22px;
    stroke: #c62828;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .ddb-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.25rem;
    color: #161613;
    margin: 0 0 8px;
    line-height: 1.2;
  }

  .ddb-desc {
    font-size: 0.85rem;
    color: #8a8a82;
    margin: 0 0 28px;
    line-height: 1.6;
  }

  .ddb-actions {
    display: flex;
    gap: 10px;
  }

  .ddb-btn-cancel {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    font-weight: 500;
    color: #6b6b64;
    background: #f7f6f3;
    border: none;
    border-radius: 10px;
    padding: 11px 20px;
    cursor: pointer;
    flex: 1;
    transition: background .15s, color .15s;
  }

  .ddb-btn-cancel:hover:not(:disabled) {
    background: #efefea;
    color: #2a2a22;
  }

  .ddb-btn-cancel:disabled { opacity: .5; cursor: not-allowed; }

  .ddb-btn-delete {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    font-weight: 600;
    color: #fff;
    background: #c62828;
    border: none;
    border-radius: 10px;
    padding: 11px 20px;
    cursor: pointer;
    flex: 1;
    transition: background .15s, box-shadow .15s, transform .12s;
  }

  .ddb-btn-delete:hover:not(:disabled) {
    background: #b71c1c;
    box-shadow: 0 4px 14px rgba(198,40,40,.28);
    transform: translateY(-1px);
  }

  .ddb-btn-delete:active:not(:disabled) { transform: translateY(0); }

  .ddb-btn-delete:disabled { opacity: .6; cursor: not-allowed; }
`;

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

const DeleteDialogBox = ({
  open,
  onClose,
  onConfirm,
  loading = false,
  title = "Delete Confirmation",
  description = "This action is permanent. Once deleted, you won't be able to recover this item. Are you sure you want to continue?",
}: DeleteDialogBoxProps) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, loading, onClose]);

  if (!open) return null;

  return createPortal(
    <>
      <style>{styles}</style>
      <div
        className="ddb-backdrop"
        onClick={(e) => {
          if (!loading && e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ddb-title"
        aria-describedby="ddb-desc"
      >
        <div className="ddb-panel" ref={panelRef}>
          <div className="ddb-icon">
            <TrashIcon />
          </div>

          <h2 className="ddb-title" id="ddb-title">
            {title}
          </h2>
          <p className="ddb-desc" id="ddb-desc">
            {description}
          </p>

          <div className="ddb-actions">
            <button
              className="ddb-btn-cancel"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              className="ddb-btn-delete"
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? "Deleting…" : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body,
  );
};

export default DeleteDialogBox;
