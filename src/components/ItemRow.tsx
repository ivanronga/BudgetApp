import React, { useState } from 'react';
import type { BudgetItem } from '../types';
import { utils } from '../services/storageService';
import { ConfirmDialog } from './ConfirmDialog';

const UNIT_OPTIONS = ['pcs', 'm', 'm²', 'm³', 'kg', 'L', 'hr', 'set', 'lot'];

const inputClass =
  'w-full px-3 py-2 border border-secondary/30 rounded-md text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-surface';

const labelClass = 'block font-mono text-xs tracking-widest text-secondary uppercase mb-1.5';

interface ItemRowProps {
  item: BudgetItem;
  categoryId: string;
  onUpdate: (categoryId: string, updatedItem: BudgetItem) => void;
  onDelete: (categoryId: string, itemId: string) => void;
}

export const ItemRow: React.FC<ItemRowProps> = ({
  item,
  categoryId,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState(item);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const qty = item.quantity ?? 1;
  const totalPredicted = item.predictedPrice * qty;
  const totalActual = item.actualPrice * qty;
  const variance = totalActual - totalPredicted;
  const varianceColor = utils.getVarianceColor(totalActual, totalPredicted);

  const handleTogglePaid = () => {
    onUpdate(categoryId, { ...item, isPaid: !item.isPaid });
  };

  const handleTogglePhase = () => {
    onUpdate(categoryId, { ...item, phase: item.phase === 2 ? 1 : 2 });
  };

  const handleSave = () => {
    onUpdate(categoryId, editedItem);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedItem(item);
    setIsEditing(false);
  };

  const editQty = editedItem.quantity ?? 1;

  if (isEditing) {
    return (
      <div className="px-6 py-5 bg-neutral">
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Item Name</label>
            <input
              type="text"
              value={editedItem.name}
              onChange={e => setEditedItem({ ...editedItem, name: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Quantity</label>
              <input
                type="number"
                min="0"
                step="any"
                value={editedItem.quantity ?? 1}
                onChange={e => setEditedItem({ ...editedItem, quantity: parseFloat(e.target.value) || 1 })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Unit</label>
              <input
                type="text"
                list="unit-options-edit"
                value={editedItem.unit ?? ''}
                onChange={e => setEditedItem({ ...editedItem, unit: e.target.value })}
                placeholder="m², pcs, hr…"
                className={inputClass}
              />
              <datalist id="unit-options-edit">
                {UNIT_OPTIONS.map(u => <option key={u} value={u} />)}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Predicted / Unit</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-secondary text-sm">€</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={editedItem.predictedPrice}
                  onChange={e => setEditedItem({ ...editedItem, predictedPrice: parseFloat(e.target.value) || 0 })}
                  className={`${inputClass} pl-6`}
                />
              </div>
              {editQty !== 1 && (
                <p className="font-mono text-xs text-secondary mt-1">
                  Total: {utils.formatCurrency(editedItem.predictedPrice * editQty)}
                </p>
              )}
            </div>
            <div>
              <label className={labelClass}>Actual / Unit</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-secondary text-sm">€</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={editedItem.actualPrice}
                  onChange={e => setEditedItem({ ...editedItem, actualPrice: parseFloat(e.target.value) || 0 })}
                  className={`${inputClass} pl-6`}
                />
              </div>
              {editQty !== 1 && (
                <p className="font-mono text-xs text-secondary mt-1">
                  Total: {utils.formatCurrency(editedItem.actualPrice * editQty)}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id={`unexpected-${item.id}`}
              checked={editedItem.isUnexpected}
              onChange={e => setEditedItem({ ...editedItem, isUnexpected: e.target.checked })}
              className="w-4 h-4 rounded border-secondary/40 cursor-pointer accent-primary"
            />
            <label htmlFor={`unexpected-${item.id}`} className="text-sm text-secondary cursor-pointer">
              Outside original budget (unexpected)
            </label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id={`paid-${item.id}`}
              checked={editedItem.isPaid}
              onChange={e => setEditedItem({ ...editedItem, isPaid: e.target.checked })}
              className="w-4 h-4 rounded border-secondary/40 cursor-pointer accent-primary"
            />
            <label htmlFor={`paid-${item.id}`} className="text-sm text-secondary cursor-pointer">
              Paid
            </label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id={`phase2-${item.id}`}
              checked={editedItem.phase === 2}
              onChange={e => setEditedItem({ ...editedItem, phase: e.target.checked ? 2 : 1 })}
              className="w-4 h-4 rounded border-secondary/40 cursor-pointer accent-primary"
            />
            <label htmlFor={`phase2-${item.id}`} className="text-sm text-secondary cursor-pointer">
              Phase 2 item
            </label>
          </div>

          <div>
            <label className={labelClass}>Notes</label>
            <textarea
              value={editedItem.notes ?? ''}
              onChange={e => setEditedItem({ ...editedItem, notes: e.target.value })}
              className={inputClass}
              rows={2}
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={handleCancel}
              className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 text-sm font-semibold bg-tertiary text-primary rounded-md hover:brightness-110 transition-all"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-3 flex items-center justify-between group hover:bg-neutral/60 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {item.isUnexpected && (
            <span className="inline-block w-2 h-2 bg-orange-400 rounded-full shrink-0" />
          )}
          <span className="font-medium text-primary text-sm truncate">{item.name}</span>
          {item.phase === 2 && (
            <span className="shrink-0 font-mono text-xs bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-sm">P2</span>
          )}
          {(qty !== 1 || item.unit) && (
            <span className="shrink-0 font-mono text-xs bg-neutral text-secondary px-2 py-0.5 rounded-sm">
              {qty} {item.unit ?? 'units'}
            </span>
          )}
        </div>
        {item.notes && (
          <p className="text-xs text-secondary mt-0.5 truncate">{item.notes}</p>
        )}
        {(qty !== 1 || item.unit) && (
          <p className="font-mono text-xs text-secondary/70 mt-0.5">
            {utils.formatCurrency(item.predictedPrice)}&nbsp;/&nbsp;{item.unit || 'unit'} predicted
            &nbsp;·&nbsp;
            {utils.formatCurrency(item.actualPrice)}&nbsp;/&nbsp;{item.unit || 'unit'} actual
          </p>
        )}
      </div>

      <div className="grid grid-cols-6 gap-4 items-center ml-6 shrink-0">
        <div className="text-right">
          <p className="font-mono text-xs text-secondary">Predicted</p>
          <p className="font-semibold text-primary text-sm">{utils.formatCurrency(totalPredicted)}</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs text-secondary">Actual</p>
          <p className="font-semibold text-primary text-sm">{utils.formatCurrency(totalActual)}</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs text-secondary">Variance</p>
          <p className={`font-semibold text-sm ${varianceColor}`}>
            {variance > 0 ? '+' : ''}{utils.formatCurrency(variance)}
          </p>
        </div>
        <div className="flex gap-1 justify-end">
          <button
            onClick={handleTogglePaid}
            title={item.isPaid ? 'Mark as unpaid' : 'Mark as paid'}
            className={`p-2 rounded-md transition-colors ${
              item.isPaid
                ? 'text-green-600 bg-green-50'
                : 'text-secondary opacity-0 group-hover:opacity-100 hover:text-green-600 hover:bg-green-50'
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>
        <div className="flex gap-1 justify-end">
          <button
            onClick={handleTogglePhase}
            title={item.phase === 2 ? 'Move to Phase 1' : 'Move to Phase 2'}
            className={`p-2 rounded-md transition-colors text-xs font-mono font-semibold ${
              item.phase === 2
                ? 'text-blue-600 bg-blue-50'
                : 'text-secondary opacity-0 group-hover:opacity-100 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            P2
          </button>
        </div>
        <div className="flex gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-secondary hover:text-primary hover:bg-neutral rounded-md transition-colors"
            title="Edit"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="p-2 text-secondary hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
            title="Delete"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
      {showDeleteConfirm && (
        <ConfirmDialog
          message={`Delete "${item.name}"?`}
          onConfirm={() => { setShowDeleteConfirm(false); onDelete(categoryId, item.id); }}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}
    </div>
  );
};
