// src/components/ContractSummary.jsx
import React from 'react';

export default function ContractSummary({ summary }) {
  if (!summary) return null;

  const cards = [
    { title: 'Total CE Contracts', count: summary.total_ce, bg: 'bg-blue-50/50', border: 'border-blue-100', text: 'text-blue-700' },
    { title: 'Total PE Contracts', count: summary.total_pe, bg: 'bg-emerald-50/50', border: 'border-emerald-100', text: 'text-emerald-700' },
    { title: 'Total FUT Contracts', count: summary.total_fut, bg: 'bg-amber-50/50', border: 'border-amber-100', text: 'text-amber-700' },
    { title: 'Total Dataset Rows', count: summary.total_rows, bg: 'bg-slate-50/50', border: 'border-slate-100', text: 'text-slate-700' },
  ];

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-slate-800 mb-3">2. Contract Summary Panel</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className={`${card.bg} p-5 rounded-xl border ${card.border} shadow-2xs`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{card.title}</p>
            <p className={`text-2xl font-bold ${card.text} mt-2 font-mono`}>
              {card.count?.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}