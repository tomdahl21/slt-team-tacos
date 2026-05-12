import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchInterviews, deleteInterview } from '../api.js';

export default function InterviewList() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchInterviews();
      setInterviews(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this interview?')) return;
    try {
      await deleteInterview(id);
      setInterviews(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="page"><p>Loading...</p></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>All Interviews</h1>
      </div>
      {interviews.length === 0 ? (
        <p className="empty-state">No interviews yet. <Link to="/interviews/new">Add one</Link>.</p>
      ) : (
        <table className="interview-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>ID</th>
              <th>Toppings</th>
              <th>Locations</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {interviews.map(interview => (
              <tr key={interview.id}>
                <td>{new Date(interview.created_at).toLocaleDateString()}</td>
                <td className="id-cell">{interview.id.slice(0, 8)}</td>
                <td>{interview.tags?.toppings?.length || 0}</td>
                <td>{interview.tags?.locations?.length || 0}</td>
                <td className="actions-cell">
                  <Link to={`/interviews/${interview.id}`} className="btn-small">View</Link>
                  <button onClick={() => handleDelete(interview.id)} className="btn-small btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
