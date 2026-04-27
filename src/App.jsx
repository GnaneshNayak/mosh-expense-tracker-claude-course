import { useState } from 'react'
import './App.css'
import Summary from './Summary'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'
import SpendingByCategory from './SpendingByCategory'

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, description: "Salary",         amount: 85000, type: "income",  category: "salary",        date: "2026-04-01" },
    { id: 2, description: "Rent",           amount: 22000, type: "expense", category: "housing",       date: "2026-04-02" },
    { id: 3, description: "Groceries",      amount:  4500, type: "expense", category: "food",          date: "2026-04-03" },
    { id: 4, description: "Freelance Work", amount: 15000, type: "income",  category: "salary",        date: "2026-04-05" },
    { id: 5, description: "Electric Bill",  amount:  2400, type: "expense", category: "utilities",     date: "2026-04-06" },
    { id: 6, description: "Dinner Out",     amount:  1800, type: "expense", category: "food",          date: "2026-04-07" },
    { id: 7, description: "Petrol",         amount:  1200, type: "expense", category: "transport",     date: "2026-04-08" },
    { id: 8, description: "Netflix",        amount:   649, type: "expense", category: "entertainment", date: "2026-04-10" },
  ]);

  const handleAddTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-row">
          <span className="masthead-mark">№ 04 — 2026</span>
          <span className="masthead-mark">PRIVATE LEDGER · INR</span>
        </div>
        <h1 className="masthead-title">
          The <em>Quiet</em> Ledger
        </h1>
        <p className="masthead-sub">
          A measured account of income, outflow, and what remains —
          <span className="masthead-sub-em"> kept in confidence.</span>
        </p>
      </header>

      <Summary transactions={transactions} />

      <div className="grid">
        <SpendingByCategory transactions={transactions} />
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </div>

      <TransactionList transactions={transactions} onDeleteTransaction={handleDeleteTransaction} />

      <footer className="colophon">
        <span>Set in Fraunces &amp; JetBrains Mono.</span>
        <span>Figures in Indian Rupees. Lakhs &amp; crores grouping.</span>
      </footer>
    </div>
  );
}

export default App
