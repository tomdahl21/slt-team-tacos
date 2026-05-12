import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TagInput from '../components/TagInput.jsx';
import CheckboxGroup from '../components/CheckboxGroup.jsx';
import { createInterview, fetchTagSuggestions } from '../api.js';

const MEAL_TIME_OPTIONS = ['breakfast', 'lunch', 'dinner', 'snack'];
const OCCASION_OPTIONS = ['solo', 'date', 'family', 'weekend', 'work', 'late-night'];

export default function NewInterview() {
  const navigate = useNavigate();
  const [rawText, setRawText] = useState('');
  const [toppings, setToppings] = useState([]);
  const [locations, setLocations] = useState([]);
  const [mealTimes, setMealTimes] = useState([]);
  const [occasions, setOccasions] = useState([]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [suggestions, setSuggestions] = useState({ toppings: [], locations: [] });

  useEffect(() => {
    fetchTagSuggestions().then(setSuggestions).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!rawText.trim()) {
      setError('Interview text is required.');
      return;
    }
    if (toppings.length === 0 && locations.length === 0) {
      setError('At least one topping or location is required.');
      return;
    }

    setSaving(true);
    try {
      await createInterview({
        rawText,
        tags: { toppings, locations, mealTimes, occasions },
        notes: notes || null,
      });
      navigate('/interviews');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <h1>New Interview</h1>
      {error && <div className="error-banner">{error}</div>}
      <form onSubmit={handleSubmit} className="interview-form">
        <div className="form-columns">
          <div className="form-left">
            <label htmlFor="rawText">Raw Interview Text</label>
            <textarea
              id="rawText"
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste the interview transcript or notes here..."
              rows={20}
            />
          </div>
          <div className="form-right">
            <div className="form-section">
              <label>Toppings</label>
              <TagInput
                tags={toppings}
                onChange={setToppings}
                suggestions={suggestions.toppings}
                placeholder="e.g. bacon, cheese, pickles"
              />
            </div>
            <div className="form-section">
              <label>Locations</label>
              <TagInput
                tags={locations}
                onChange={setLocations}
                suggestions={suggestions.locations}
                placeholder="e.g. home, McDonald's, local diner"
              />
            </div>
            <CheckboxGroup
              label="Meal Times"
              options={MEAL_TIME_OPTIONS}
              selected={mealTimes}
              onChange={setMealTimes}
            />
            <CheckboxGroup
              label="Occasions"
              options={OCCASION_OPTIONS}
              selected={occasions}
              onChange={setOccasions}
            />
            <div className="form-section">
              <label htmlFor="notes">Notes (optional)</label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any qualitative observations..."
                rows={4}
              />
            </div>
          </div>
        </div>
        <div className="form-actions">
          <button type="button" onClick={() => navigate('/interviews')} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save Interview'}
          </button>
        </div>
      </form>
    </div>
  );
}
