import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TagInput from '../components/TagInput.jsx';
import CheckboxGroup from '../components/CheckboxGroup.jsx';
import { fetchInterview, updateInterview, fetchTagSuggestions } from '../api.js';

const MEAL_TIME_OPTIONS = ['breakfast', 'lunch', 'dinner', 'snack'];
const OCCASION_OPTIONS = ['solo', 'date', 'family', 'weekend', 'work', 'late-night'];

export default function InterviewDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [editing, setEditing] = useState(false);
  const [toppings, setToppings] = useState([]);
  const [locations, setLocations] = useState([]);
  const [mealTimes, setMealTimes] = useState([]);
  const [occasions, setOccasions] = useState([]);
  const [rawText, setRawText] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState({ toppings: [], locations: [] });

  useEffect(() => {
    fetchInterview(id).then(data => {
      setInterview(data);
      setRawText(data.raw_text);
      setToppings(data.tags?.toppings || []);
      setLocations(data.tags?.locations || []);
      setMealTimes(data.tags?.mealTimes || []);
      setOccasions(data.tags?.occasions || []);
      setNotes(data.notes || '');
    }).catch(() => navigate('/interviews'));

    fetchTagSuggestions().then(setSuggestions).catch(() => {});
  }, [id, navigate]);

  const handleSave = async () => {
    setError('');
    if (toppings.length === 0 && locations.length === 0) {
      setError('At least one topping or location is required.');
      return;
    }
    setSaving(true);
    try {
      const updated = await updateInterview(id, {
        rawText,
        tags: { toppings, locations, mealTimes, occasions },
        notes: notes || null,
      });
      setInterview(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!interview) return <div className="page"><p>Loading...</p></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Interview {interview.id.slice(0, 8)}</h1>
        <div>
          {!editing && <button onClick={() => setEditing(true)} className="btn-primary">Edit</button>}
          <button onClick={() => navigate('/interviews')} className="btn-secondary">Back to List</button>
        </div>
      </div>
      <p className="meta">Created: {new Date(interview.created_at).toLocaleString()}</p>
      {error && <div className="error-banner">{error}</div>}

      <div className="detail-columns">
        <div className="detail-left">
          <h2>Raw Text</h2>
          {editing ? (
            <textarea value={rawText} onChange={(e) => setRawText(e.target.value)} rows={20} />
          ) : (
            <pre className="raw-text">{interview.raw_text}</pre>
          )}
        </div>
        <div className="detail-right">
          <h2>Tagged Data</h2>
          {editing ? (
            <>
              <div className="form-section">
                <label>Toppings</label>
                <TagInput tags={toppings} onChange={setToppings} suggestions={suggestions.toppings} />
              </div>
              <div className="form-section">
                <label>Locations</label>
                <TagInput tags={locations} onChange={setLocations} suggestions={suggestions.locations} />
              </div>
              <CheckboxGroup label="Meal Times" options={MEAL_TIME_OPTIONS} selected={mealTimes} onChange={setMealTimes} />
              <CheckboxGroup label="Occasions" options={OCCASION_OPTIONS} selected={occasions} onChange={setOccasions} />
              <div className="form-section">
                <label>Notes</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} />
              </div>
              <div className="form-actions">
                <button onClick={() => setEditing(false)} className="btn-secondary">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="btn-primary">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="tag-display">
                <h3>Toppings</h3>
                <div className="tag-list">
                  {interview.tags?.toppings?.map((t, i) => <span key={i} className="tag">{t.name}</span>)}
                  {(!interview.tags?.toppings || interview.tags.toppings.length === 0) && <span className="empty">None</span>}
                </div>
              </div>
              <div className="tag-display">
                <h3>Locations</h3>
                <div className="tag-list">
                  {interview.tags?.locations?.map((l, i) => <span key={i} className="tag">{l.name}</span>)}
                  {(!interview.tags?.locations || interview.tags.locations.length === 0) && <span className="empty">None</span>}
                </div>
              </div>
              <div className="tag-display">
                <h3>Meal Times</h3>
                <div className="tag-list">
                  {interview.tags?.mealTimes?.map((m, i) => <span key={i} className="tag">{m}</span>)}
                  {(!interview.tags?.mealTimes || interview.tags.mealTimes.length === 0) && <span className="empty">None</span>}
                </div>
              </div>
              <div className="tag-display">
                <h3>Occasions</h3>
                <div className="tag-list">
                  {interview.tags?.occasions?.map((o, i) => <span key={i} className="tag">{o}</span>)}
                  {(!interview.tags?.occasions || interview.tags.occasions.length === 0) && <span className="empty">None</span>}
                </div>
              </div>
              {interview.notes && (
                <div className="tag-display">
                  <h3>Notes</h3>
                  <p>{interview.notes}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
