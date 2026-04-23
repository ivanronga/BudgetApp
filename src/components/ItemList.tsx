import React from 'react';
import type { BudgetItem } from '../types';
import { utils } from '../services/storageService';
import { ItemRow } from './ItemRow';

interface ItemListProps {
  items: BudgetItem[];
  categoryId: string;
  onUpdateItem: (categoryId: string, updatedItem: BudgetItem) => void;
  onDeleteItem: (categoryId: string, itemId: string) => void;
}

export const ItemList: React.FC<ItemListProps> = ({
  items,
  categoryId,
  onUpdateItem,
  onDeleteItem,
}) => {
  const phase1Items = items.filter(item => item.phase !== 2);
  const phase2Items = items.filter(item => item.phase === 2);

  const budgetedItems = phase1Items.filter(item => !item.isUnexpected);
  const unexpectedItems = phase1Items.filter(item => item.isUnexpected);

  const budgetedTotal = budgetedItems.reduce(
    (sum, item) => sum + item.predictedPrice * (item.quantity ?? 1), 0
  );
  const budgetedSpent = budgetedItems.reduce(
    (sum, item) => sum + item.actualPrice * (item.quantity ?? 1), 0
  );
  const unexpectedSpent = unexpectedItems.reduce(
    (sum, item) => sum + item.actualPrice * (item.quantity ?? 1), 0
  );

  const renderSection = (sectionItems: BudgetItem[], label: React.ReactNode, count: number) => (
    <>
      <div className="px-6 py-2.5 bg-neutral flex justify-between items-center">
        <p className="font-mono text-xs tracking-widest text-secondary uppercase flex items-center gap-2">
          {label}
        </p>
        <span className="font-mono text-xs text-secondary">{count}</span>
      </div>
      {sectionItems.map(item => (
        <ItemRow
          key={item.id}
          item={item}
          categoryId={categoryId}
          onUpdate={onUpdateItem}
          onDelete={onDeleteItem}
        />
      ))}
    </>
  );

  return (
    <div className="divide-y divide-secondary/8">

      {budgetedItems.length > 0 && renderSection(
        budgetedItems,
        'Budgeted Items',
        budgetedItems.length
      )}

      {unexpectedItems.length > 0 && renderSection(
        unexpectedItems,
        <><span className="inline-block w-2 h-2 bg-orange-400 rounded-full" />Unexpected</>,
        unexpectedItems.length
      )}

      {phase2Items.length > 0 && renderSection(
        phase2Items,
        <><span className="inline-block w-2 h-2 bg-blue-400 rounded-full" />Phase 2</>,
        phase2Items.length
      )}

      {items.length === 0 && (
        <div className="px-6 py-10 text-center">
          <p className="text-secondary text-sm">No items yet.</p>
        </div>
      )}

      {items.length > 0 && (
        <div className="px-6 py-4 bg-neutral">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-secondary uppercase">Budgeted</p>
              <p className="font-bold text-primary mt-1">{utils.formatCurrency(budgetedTotal)}</p>
            </div>
            <div>
              <p className="font-mono text-xs tracking-widest text-secondary uppercase">Spent</p>
              <p className={`font-bold mt-1 ${utils.getVarianceColor(budgetedSpent, budgetedTotal)}`}>
                {utils.formatCurrency(budgetedSpent)}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs tracking-widest text-secondary uppercase">Unexpected</p>
              <p className="font-bold text-orange-500 mt-1">{utils.formatCurrency(unexpectedSpent)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
