import React, { useState } from 'react';
import type { Category, BudgetItem } from '../types';
import { budgetCalculations, utils } from '../services/storageService';
import { ItemList } from './ItemList';

interface CategoryListProps {
  categories: Category[];
  onUpdateItem: (categoryId: string, updatedItem: BudgetItem) => void;
  onDeleteItem: (categoryId: string, itemId: string) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  onUpdateItem,
  onDeleteItem,
}) => {
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(
    categories.length > 0 ? categories[0].id : null
  );

  return (
    <div className="space-y-4">
      {categories.map(category => {
        const { budgeted, spent, unexpectedSpent, categoryVariance } =
          budgetCalculations.calculateCategoryTotals(category);
        const isExpanded = expandedCategoryId === category.id;

        return (
          <div
            key={category.id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            {/* Category Header */}
            <button
              onClick={() =>
                setExpandedCategoryId(
                  isExpanded ? null : category.id
                )
              }
              className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 text-left">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="text-sm text-gray-600 text-left">
                      {category.description}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Budgeted</p>
                  <p className="text-lg font-bold text-slate-900">
                    {utils.formatCurrency(budgeted)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Spent</p>
                  <p className={`text-lg font-bold ${utils.getVarianceColor(
                    spent + unexpectedSpent,
                    budgeted
                  )}`}>
                    {utils.formatCurrency(spent + unexpectedSpent)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Variance</p>
                  <p className={`text-lg font-bold ${utils.getVarianceColor(
                    spent,
                    budgeted
                  )}`}>
                    {utils.formatCurrency(categoryVariance)}
                  </p>
                </div>
              </div>
              <svg
                className={`w-6 h-6 text-gray-600 transition-transform ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>

            {/* Category Items */}
            {isExpanded && (
              <div className="border-t border-gray-100">
                <ItemList
                  items={category.items}
                  categoryId={category.id}
                  onUpdateItem={onUpdateItem}
                  onDeleteItem={onDeleteItem}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
