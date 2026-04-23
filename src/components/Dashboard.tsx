import React from 'react';
import type { BudgetSummary } from '../types';
import { utils } from '../services/storageService';

interface DashboardProps {
  summary: BudgetSummary;
}

export const Dashboard: React.FC<DashboardProps> = ({ summary }) => {
  const isOver = summary.variance > 0;
  const isUnder = summary.variance < 0;

  const spentPct = summary.originalEstimate > 0
    ? Math.min(100, Math.max(0, (summary.totalSpent / summary.originalEstimate) * 100))
    : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">

        <div className="bg-surface rounded-lg p-6">
          <p className="font-mono text-xs tracking-widest text-secondary uppercase">
            Original Estimate
          </p>
          <p className="text-3xl font-bold text-primary mt-2">
            {utils.formatCurrency(summary.originalEstimate)}
          </p>
          <p className="font-mono text-xs text-secondary mt-2">budgeted amount</p>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <p className="font-mono text-xs tracking-widest text-secondary uppercase">
            Total Spent
          </p>
          <p className="text-3xl font-bold text-primary mt-2">
            {utils.formatCurrency(summary.totalSpent)}
          </p>
          <p className="font-mono text-xs text-secondary mt-2">all expenses</p>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <p className="font-mono text-xs tracking-widest text-secondary uppercase">
            Variance
          </p>
          <p className={`text-3xl font-bold mt-2 ${
            isOver ? 'text-red-600' : isUnder ? 'text-green-600' : 'text-secondary'
          }`}>
            {isOver ? '+' : ''}{utils.formatCurrency(summary.variance)}
          </p>
          <p className="font-mono text-xs text-secondary mt-2">
            {isOver ? 'over budget' : isUnder ? 'under budget' : 'on budget'}
          </p>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <p className="font-mono text-xs tracking-widest text-secondary uppercase">
            Unexpected
          </p>
          <p className="text-3xl font-bold text-primary mt-2">
            {utils.formatCurrency(summary.unexpectedTotal)}
          </p>
          <p className="font-mono text-xs text-secondary mt-2">outside budget</p>
        </div>

        <div className="bg-green-50 rounded-lg p-6">
          <p className="font-mono text-xs tracking-widest text-green-700 uppercase">
            Paid
          </p>
          <p className="text-3xl font-bold text-green-700 mt-2">
            {utils.formatCurrency(summary.totalPaid)}
          </p>
          <p className="font-mono text-xs text-green-600 mt-2">invoices settled</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-surface rounded-lg px-6 py-5">
        <div className="flex items-center justify-between mb-3">
          <p className="font-mono text-xs tracking-widest text-secondary uppercase">
            Budget Progress
          </p>
          <p className={`font-mono text-xs font-medium ${
            isOver ? 'text-red-600' : 'text-green-600'
          }`}>
            {summary.budgetedVariance > 0 ? '+' : ''}
            {utils.formatCurrency(summary.budgetedVariance)} from estimate
          </p>
        </div>
        <div className="w-full bg-neutral rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              isOver ? 'bg-red-500' : 'bg-tertiary'
            }`}
            style={{ width: `${spentPct}%` }}
          />
        </div>
        <p className="font-mono text-xs text-secondary mt-2">
          {Math.round(spentPct)}% of budgeted amount spent
        </p>
      </div>
    </div>
  );
};
