import React, { useState } from 'react';
import type { BudgetItem } from '../types';
import { utils } from '../services/storageService';

const UNIT_OPTIONS = ['pcs', 'm', 'm²', 'm³', 'kg', 'L', 'hr', 'set', 'lot'];

interface AddItemFormProps {
  categoryId: string;
  categoryName: string;
  onAddItem: (item: Omit<BudgetItem, 'id'>) => void;
  onCancel: () => void;
}

const inputClass =
  'w-full px-3 py-2 border border-secondary/30 rounded-md text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-surface';

const labelClass = 'block font-mono text-xs tracking-widest text-secondary uppercase mb-1.5';

export const AddItemForm: React.FC<AddItemFormProps> = ({
  categoryId,
  categoryName,
  onAddItem,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '1',
    unit: 'pcs',
    predictedPrice: '',
    actualPrice: '',
    isUnexpected: false,
    phase: 1 as 1 | 2,
    notes: '',
  });

  const qty = parseFloat(formData.quantity) || 1;
  const predictedTotal = (parseFloat(formData.predictedPrice) || 0) * qty;
  const actualTotal = (parseFloat(formData.actualPrice) || 0) * qty;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onAddItem({
        categoryId,
        name: formData.name,
        quantity: parseFloat(formData.quantity) || 1,
        unit: formData.unit.trim() || undefined,
        predictedPrice: parseFloat(formData.predictedPrice) || 0,
        actualPrice: parseFloat(formData.actualPrice) || 0,
        isUnexpected: formData.isUnexpected,
        isPaid: false,
        phase: formData.phase,
        createdAt: new Date().toISOString(),
        notes: formData.notes,
      });
      onCancel();
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-secondary/10 p-6">
      <p className="font-mono text-xs tracking-widest text-secondary uppercase mb-4">
        New item — {categoryName}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass}>Item Name *</label>
          <input
            type="text"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Kitchen Cabinets"
            className={inputClass}
            required
            autoFocus
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Quantity *</label>
            <input
              type="number"
              min="0"
              step="any"
              value={formData.quantity}
              onChange={e => setFormData({ ...formData, quantity: e.target.value })}
              placeholder="1"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Unit Type</label>
            <input
              type="text"
              list="unit-options-add"
              value={formData.unit}
              onChange={e => setFormData({ ...formData, unit: e.target.value })}
              placeholder="m², pcs, hr…"
              className={inputClass}
            />
            <datalist id="unit-options-add">
              {UNIT_OPTIONS.map(u => <option key={u} value={u} />)}
            </datalist>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Predicted / Unit *</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-secondary text-sm">€</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.predictedPrice}
                onChange={e => setFormData({ ...formData, predictedPrice: e.target.value })}
                placeholder="0.00"
                className={`${inputClass} pl-6`}
                required
              />
            </div>
            {qty !== 1 && (
              <p className="font-mono text-xs text-secondary mt-1">
                Total: {utils.formatCurrency(predictedTotal)}
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>Actual / Unit *</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-secondary text-sm">€</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.actualPrice}
                onChange={e => setFormData({ ...formData, actualPrice: e.target.value })}
                placeholder="0.00"
                className={`${inputClass} pl-6`}
                required
              />
            </div>
            {qty !== 1 && (
              <p className="font-mono text-xs text-secondary mt-1">
                Total: {utils.formatCurrency(actualTotal)}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="isUnexpected"
            checked={formData.isUnexpected}
            onChange={e => setFormData({ ...formData, isUnexpected: e.target.checked })}
            className="w-4 h-4 rounded border-secondary/40 cursor-pointer accent-primary"
          />
          <label htmlFor="isUnexpected" className="text-sm text-secondary cursor-pointer">
            Outside original budget (unexpected)
          </label>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="isPhase2"
            checked={formData.phase === 2}
            onChange={e => setFormData({ ...formData, phase: e.target.checked ? 2 : 1 })}
            className="w-4 h-4 rounded border-secondary/40 cursor-pointer accent-primary"
          />
          <label htmlFor="isPhase2" className="text-sm text-secondary cursor-pointer">
            Phase 2 item
          </label>
        </div>

        <div>
          <label className={labelClass}>Notes</label>
          <textarea
            value={formData.notes}
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Optional"
            className={inputClass}
            rows={2}
          />
        </div>

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-sm font-semibold bg-tertiary text-primary rounded-md hover:brightness-110 transition-all"
          >
            Add Item
          </button>
        </div>
      </form>
    </div>
  );
};
