import { useState } from 'react';
import { formatINR } from './format';

const categories = ["food", "housing", "utilities", "transport", "entertainment", "salary", "other"];

const dateFmt = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' });

function TransactionList({ transactions, onDeleteTransaction }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }

  return (
    <section className="card ledger-card">
      <header className="card-head ledger-head">
        <div>
          <span className="card-eyebrow">ledger</span>
          <h2 className="card-title">Recent <em>movements</em></h2>
        </div>
        <div className="ledger-filters">
          <div className="select-wrap select-wrap--sm">
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All types</option>
              <option value="income">Income only</option>
              <option value="expense">Expense only</option>
            </select>
            <span className="select-caret" aria-hidden>▾</span>
          </div>
          <div className="select-wrap select-wrap--sm">
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="all">All categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <span className="select-caret" aria-hidden>▾</span>
          </div>
        </div>
      </header>

      {filteredTransactions.length === 0 ? (
        <p className="empty">Nothing recorded under this filter.</p>
      ) : (
        <ul className="ledger">
          {filteredTransactions.map((t) => {
            const dateObj = new Date(t.date);
            const day = isNaN(dateObj) ? '' : dateFmt.format(dateObj);
            return (
              <li key={t.id} className={`row row--${t.type}`}>
                <span className="row-date">{day}</span>
                <span className="row-desc">
                  <span className="row-desc-main">{t.description}</span>
                  <span className="row-cat">{t.category}</span>
                </span>
                <span className={`row-amount row-amount--${t.type}`}>
                  <span className="row-sign">{t.type === 'income' ? '+' : '−'}</span>
                  {formatINR(t.amount)}
                </span>
                <button
                  className="row-del"
                  aria-label={`Delete ${t.description}`}
                  onClick={() => {
                    if (window.confirm(`Delete "${t.description}"?`)) onDeleteTransaction(t.id);
                  }}
                >
                  ×
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default TransactionList;
