import { useState, useEffect } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import InterviewList from './pages/InterviewList.jsx'
import NewInterview from './pages/NewInterview.jsx'
import InterviewDetail from './pages/InterviewDetail.jsx'
import Trends from './pages/Trends.jsx'
import './App.css'

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div className="app">
      <nav className="nav">
        <Link to="/" className="nav-brand">🍔 BURGER TIME</Link>
        <div className="nav-links">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/trends">Trends</NavLink>
          <NavLink to="/interviews">Interviews</NavLink>
          <Link to="/interviews/new" className="btn-primary nav-btn">+ New Interview</Link>
          <button onClick={toggleTheme} className="theme-toggle" title="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/interviews" element={<InterviewList />} />
          <Route path="/interviews/new" element={<NewInterview />} />
          <Route path="/interviews/:id" element={<InterviewDetail />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
