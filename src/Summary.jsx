import { formatINR } from './format';

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

  return (
    <section className="summary">
      <article className="stat stat--income">
        <div className="stat-meta">
          <span className="stat-index">i.</span>
          <span className="stat-label">Inflow</span>
        </div>
        <div className="stat-value">{formatINR(totalIncome)}</div>
        <div className="stat-foot">earnings, salary &amp; misc credits</div>
      </article>

      <article className="stat stat--expense">
        <div className="stat-meta">
          <span className="stat-index">ii.</span>
          <span className="stat-label">Outflow</span>
        </div>
        <div className="stat-value">{formatINR(totalExpenses)}</div>
        <div className="stat-foot">all debits across categories</div>
      </article>

      <article className="stat stat--balance">
        <div className="stat-meta">
          <span className="stat-index">iii.</span>
          <span className="stat-label">Net Position</span>
        </div>
        <div className="stat-value">{formatINR(balance)}</div>
        <div className="stat-foot">
          {balance >= 0 ? 'in surplus' : 'in deficit'} · saving rate{' '}
          <span className="stat-rate">{savingsRate}%</span>
        </div>
      </article>
    </section>
  );
}

export default Summary;
