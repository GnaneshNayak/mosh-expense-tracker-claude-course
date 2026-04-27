import { useState } from 'react';
import { CATEGORIES } from './categories';

function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!description.trim()) {
      next.description = 'Add a short description.';
    }
    const parsed = Number(amount);
    if (amount === '' || Number.isNaN(parsed)) {
      next.amount = 'Enter an amount in rupees.';
    } else if (parsed <= 0) {
      next.amount = 'Amount must be greater than zero.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    onAddTransaction({
      id: Date.now(),
      description: description.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
    setErrors({});
  };

  const onDescChange = (e) => {
    setDescription(e.target.value);
    if (errors.description) setErrors(prev => ({ ...prev, description: undefined }));
  };

  const onAmountChange = (e) => {
    setAmount(e.target.value);
    if (errors.amount) setErrors(prev => ({ ...prev, amount: undefined }));
  };

  return (
    <section className="card form-card">
      <header className="card-head">
        <span className="card-eyebrow">entry</span>
        <h2 className="card-title">Record a <em>movement</em></h2>
      </header>

      <form onSubmit={handleSubmit} className="form" noValidate>
        <label className={`field field--wide ${errors.description ? 'field--error' : ''}`}>
          <span className="field-label">Description</span>
          <input
            type="text"
            placeholder="e.g. Tea at the corner stall"
            value={description}
            onChange={onDescChange}
            aria-invalid={errors.description ? 'true' : 'false'}
            aria-describedby={errors.description ? 'desc-error' : undefined}
          />
          {errors.description && (
            <span id="desc-error" className="field-error" role="alert">
              {errors.description}
            </span>
          )}
        </label>

        <label className={`field ${errors.amount ? 'field--error' : ''}`}>
          <span className="field-label">Amount (₹)</span>
          <input
            type="number"
            placeholder="0"
            min="1"
            step="1"
            value={amount}
            onChange={onAmountChange}
            aria-invalid={errors.amount ? 'true' : 'false'}
            aria-describedby={errors.amount ? 'amount-error' : undefined}
          />
          {errors.amount && (
            <span id="amount-error" className="field-error" role="alert">
              {errors.amount}
            </span>
          )}
        </label>

        <div className="segmented" role="group" aria-label="Transaction type">
          <button
            type="button"
            aria-pressed={type === 'income'}
            className={`seg ${type === 'income' ? 'seg--active seg--income' : ''}`}
            onClick={() => setType('income')}
          >
            + Income
          </button>
          <button
            type="button"
            aria-pressed={type === 'expense'}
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
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <span className="select-caret" aria-hidden="true">▾</span>
          </div>
        </label>

        <button type="submit" className="submit">
          <span>Commit entry</span>
          <span className="submit-arrow" aria-hidden="true">↗</span>
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
