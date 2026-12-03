"use client";

import { useBag } from "@/context/BagContext";

export default function Toast() {
  const { toast, openBag, dismissToast } = useBag();
  return (
    <div className="toast-wrap" aria-live="polite">
      {toast && (
        <div key={toast.id} className="toast" role="status">
          <span className="toast-star">★</span>
          <span className="toast-msg">{toast.msg}</span>
          <button onClick={openBag}>VIEW BAG</button>
          <button onClick={dismissToast} aria-label="Dismiss">
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
