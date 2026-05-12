import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { fetchAggregations } from '../api.js';

const COLORS = ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#1abc9c', '#3498db', '#9b59b6', '#e84393', '#636e72', '#fd79a8'];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const agg = await fetchAggregations();
      setData(agg);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <div className="page"><p>Loading dashboard...</p></div>;
  if (!data) return <div className="page"><p>Failed to load data.</p></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Burger Interview Insights</h1>
      </div>

      <div className="summary-cards">
        <div className="card">
          <div className="card-number">{data.totalInterviews}</div>
          <div className="card-label">Total Interviews</div>
        </div>
        <div className="card">
          <div className="card-number">{data.toppings.length}</div>
          <div className="card-label">Unique Toppings</div>
        </div>
        <div className="card">
          <div className="card-number">{data.locations.length}</div>
          <div className="card-label">Unique Locations</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h2>Top Toppings</h2>
          {data.toppings.length > 0 ? (
            <ResponsiveContainer width="100%" height={Math.max(300, data.toppings.length * 36)}>
              <BarChart data={data.toppings} layout="vertical" margin={{ left: 10, right: 10 }}>
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 13 }} interval={0} />
                <Tooltip formatter={(value, name, props) => [`${value} (${props.payload.percentage}%)`, 'Mentions']} />
                <Bar dataKey="count" fill="#e74c3c" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="empty">No data yet</p>}
        </div>

        <div className="dashboard-panel">
          <h2>Top Locations</h2>
          {data.locations.length > 0 ? (
            <ResponsiveContainer width="100%" height={Math.max(300, data.locations.length * 36)}>
              <BarChart data={data.locations} layout="vertical" margin={{ left: 10, right: 10 }}>
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" width={160} tick={{ fontSize: 13 }} interval={0} />
                <Tooltip formatter={(value, name, props) => [`${value} (${props.payload.percentage}%)`, 'Mentions']} />
                <Bar dataKey="count" fill="#3498db" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="empty">No data yet</p>}
        </div>

        <div className="dashboard-panel">
          <h2>Meal Times</h2>
          {data.mealTimes.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.mealTimes}
                  dataKey="count"
                  nameKey="time"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ time, percentage }) => `${time} (${percentage}%)`}
                >
                  {data.mealTimes.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Count']} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="empty">No data yet</p>}
        </div>

        <div className="dashboard-panel">
          <h2>🎉 Occasions</h2>
          {data.occasions.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.occasions}
                  dataKey="count"
                  nameKey="occasion"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ occasion, percentage }) => `${occasion} (${percentage}%)`}
                >
                  {data.occasions.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Count']} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p className="empty">No data yet</p>}
        </div>
      </div>

      <div className="dashboard-footer">
        <Link to="/interviews">View All Interviews &rarr;</Link>
        <button onClick={load} className="btn-secondary">Refresh</button>
      </div>
    </div>
  );
}
