import { useState } from 'react';

const categories = ["food", "housing", "utilities", "transport", "entertainment", "salary", "other"];

function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    onAddTransaction({
      id: Date.now(),
      description,
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  return (
    <section className="card form-card">
      <header className="card-head">
        <span className="card-eyebrow">entry</span>
        <h2 className="card-title">Record a <em>movement</em></h2>
      </header>

      <form onSubmit={handleSubmit} className="form">
        <label className="field field--wide">
          <span className="field-label">Description</span>
          <input
            type="text"
            placeholder="e.g. Tea at the corner stall"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="field-label">Amount (₹)</span>
          <input
            type="number"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>

        <div className="segmented" role="radiogroup" aria-label="Type">
          <button
            type="button"
            role="radio"
            aria-checked={type === 'income'}
            className={`seg ${type === 'income' ? 'seg--active seg--income' : ''}`}
            onClick={() => setType('income')}
          >
            + Income
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={type === 'expense'}
            className={`seg ${type === 'expense' ? 'seg--active seg--expense' : ''}`}
            onClick={() => setType('expense')}
          >
            − Expense
          </button>
        </div>

        <label className="field">
          <span className="field-label">Category</span>
          <div className="select-wrap">
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <span className="select-caret" aria-hidden>▾</span>
          </div>
        </label>

        <button type="submit" className="submit">
          <span>Commit entry</span>
          <span className="submit-arrow" aria-hidden>↗</span>
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
