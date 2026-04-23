import React from 'react';

interface ConfirmDialogProps {
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  message,
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
}) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
    onClick={onCancel}
  >
    <div
      className="bg-surface rounded-lg border border-secondary/10 p-6 max-w-sm w-full mx-4 shadow-xl"
      onClick={e => e.stopPropagation()}
    >
      <p className="text-sm text-primary mb-6">{message}</p>
      <div className="flex gap-3 justify-end">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="px-5 py-2 text-sm font-semibold bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  </div>
);
