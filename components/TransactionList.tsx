import React from 'react';
import { Transaction } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  return (
    <div className="bg-fintech-card rounded-xl border border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex justify-between items-center">
        <h3 className="font-semibold text-slate-200">Recent Transactions</h3>
        <button className="text-xs text-fintech-accent hover:text-blue-400 transition-colors">
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-900/50 text-slate-400 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Merchant</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {transactions.slice(0, 6).map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-4 py-3 text-slate-500 font-mono text-xs">
                  {new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </td>
                <td className="px-4 py-3 font-medium text-slate-200">
                  {tx.merchant}
                </td>
                <td className="px-4 py-3">
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-medium bg-opacity-20"
                    style={{ 
                        backgroundColor: `${CATEGORY_COLORS[tx.category]}20`,
                        color: CATEGORY_COLORS[tx.category] 
                    }}
                  >
                    {tx.category}
                  </span>
                </td>
                <td className={`px-4 py-3 text-right font-mono font-medium ${tx.type === 'credit' ? 'text-emerald-400' : 'text-slate-200'}`}>
                  {tx.type === 'credit' ? '+' : ''}${tx.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;