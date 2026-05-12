import { useState, useEffect } from 'react';
import { fetchAggregations } from '../api.js';

const TOPPING_ART = {
  cheese:    { emoji: '🧀', bg: '#3a3500' },
  lettuce:   { emoji: '🥬', bg: '#0a3a0a' },
  tomato:    { emoji: '🍅', bg: '#3a0a0a' },
  pickles:   { emoji: '🥒', bg: '#0a2a0a' },
  bacon:     { emoji: '🥓', bg: '#3a1a0a' },
  onion:     { emoji: '🧅', bg: '#2a1a00' },
  onions:    { emoji: '🧅', bg: '#2a1a00' },
  mustard:   { emoji: '🟡', bg: '#3a3000' },
  ketchup:   { emoji: '🟥', bg: '#3a0a0a' },
  jalapeño:  { emoji: '🌶️', bg: '#2a1500' },
  jalapeños: { emoji: '🌶️', bg: '#2a1500' },
  avocado:   { emoji: '🥑', bg: '#0a2a0a' },
  mushrooms: { emoji: '🍄', bg: '#2a1a1a' },
  mayo:      { emoji: '🫙', bg: '#2a2a2a' },
  bbq:       { emoji: '🍖', bg: '#2a0a00' },
  pepper:    { emoji: '🫑', bg: '#0a2a0a' },
  'american cheese': { emoji: '🧀', bg: '#3a3500' },
  sriracha:  { emoji: '🔥', bg: '#3a0a00' },
  egg:       { emoji: '🍳', bg: '#2a2a00' },
};

const DEFAULT_ART = { emoji: '🍔', bg: '#1a1a2e' };

function getMedalEmoji(rank) {
  if (rank === 0) return '🥇';
  if (rank === 1) return '🥈';
  if (rank === 2) return '🥉';
  return `#${rank + 1}`;
}

function getArtForTopping(name) {
  const lower = name.toLowerCase();
  for (const [key, art] of Object.entries(TOPPING_ART)) {
    if (lower.includes(key)) return art;
  }
  return DEFAULT_ART;
}

export default function Trends() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAggregations()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page"><p>Loading trends...</p></div>;
  if (!data) return <div className="page"><p>Failed to load data.</p></div>;

  const topToppings = data.toppings.slice(0, 10);

  return (
    <div className="page">
      <div className="page-header">
        <h1>🔥 Trending Toppings</h1>
      </div>
      <p className="trends-subtitle">
        The most popular toppings across {data.totalInterviews} customer interviews
      </p>

      <div className="trends-grid">
        {topToppings.map((topping, i) => (
          <div key={topping.name} className={`trend-card ${i < 3 ? 'trend-card-top' : ''}`}>
            <div
              className="trend-card-art"
              style={{ background: getArtForTopping(topping.name).bg }}
            >
              <span className="trend-emoji">{getArtForTopping(topping.name).emoji}</span>
              <span className="trend-rank">{getMedalEmoji(i)}</span>
              <div className="pixel-grid" />
            </div>
            <div className="trend-card-body">
              <h3 className="trend-name">{topping.name}</h3>
              <div className="trend-stats">
                <span className="trend-count">{topping.count} mentions</span>
                <span className="trend-pct">{topping.percentage}%</span>
              </div>
              <div className="trend-bar-bg">
                <div
                  className="trend-bar-fill"
                  style={{ width: `${topping.percentage}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
