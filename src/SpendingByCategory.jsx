import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { formatINR, formatINRCompact } from './format';

const PALETTE = ['#d4a24c', '#e07a5f', '#a48b6c', '#c98c5b', '#b6975a', '#8d6e4f', '#6f5a44'];

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const { category, total } = payload[0].payload;
  return (
    <div className="tip">
      <div className="tip-cat">{category}</div>
      <div className="tip-val">{formatINR(total)}</div>
    </div>
  );
}

function SpendingByCategory({ transactions }) {
  const totalsByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

  const data = Object.entries(totalsByCategory)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);

  const grandTotal = data.reduce((s, d) => s + d.total, 0);
  const top = data[0];

  return (
    <section className="card chart-card">
      <header className="card-head">
        <span className="card-eyebrow">composition</span>
        <h2 className="card-title">Where it <em>went</em></h2>
      </header>

      {data.length === 0 ? (
        <p className="empty">No expenses recorded yet.</p>
      ) : (
        <>
          <div className="chart-headline">
            <span className="chart-headline-num">{formatINR(grandTotal)}</span>
            <span className="chart-headline-sub">
              across {data.length} categor{data.length === 1 ? 'y' : 'ies'}
              {top && <> · led by <em>{top.category}</em></>}
            </span>
          </div>
          <ResponsiveContainer
            width="100%"
            height={240}
            role="img"
            aria-label={`Spending by category bar chart. Total ${formatINR(grandTotal)} across ${data.length} categor${data.length === 1 ? 'y' : 'ies'}${top ? `, led by ${top.category} at ${formatINR(top.total)}` : ''}.`}
          >
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <XAxis
                dataKey="category"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#8d8473', fontSize: 11, fontFamily: 'JetBrains Mono', letterSpacing: 0.4 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#5e564a', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                tickFormatter={(v) => formatINRCompact(v)}
                width={64}
              />
              <Tooltip cursor={{ fill: 'rgba(212, 162, 76, 0.06)' }} content={<CustomTooltip />} />
              <Bar dataKey="total" radius={[3, 3, 0, 0]} maxBarSize={42}>
                {data.map((entry, index) => (
                  <Cell key={entry.category} fill={PALETTE[index % PALETTE.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </>
      )}
    </section>
  );
}

export default SpendingByCategory;
