import { useState, useRef, useEffect } from 'react';

export default function TagInput({ tags, onChange, suggestions = [], placeholder = 'Type and press Enter' }) {
  const [input, setInput] = useState('');
  const [filtered, setFiltered] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (input.trim() && suggestions.length > 0) {
      const lower = input.toLowerCase();
      const matches = suggestions.filter(
        s => s.toLowerCase().includes(lower) && !tags.some(t => t.name.toLowerCase() === s.toLowerCase())
      );
      setFiltered(matches.slice(0, 5));
      setShowSuggestions(matches.length > 0);
    } else {
      setFiltered([]);
      setShowSuggestions(false);
    }
  }, [input, suggestions, tags]);

  const addTag = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (tags.some(t => t.name.toLowerCase() === trimmed.toLowerCase())) return;
    onChange([...tags, { name: trimmed, addedAt: new Date().toISOString() }]);
    setInput('');
    setShowSuggestions(false);
  };

  const removeTag = (index) => {
    onChange(tags.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag(input);
    }
  };

  return (
    <div className="tag-input-wrapper">
      <div className="tag-list">
        {tags.map((tag, i) => (
          <span key={i} className="tag">
            {tag.name}
            <button type="button" onClick={() => removeTag(i)} className="tag-remove">&times;</button>
          </span>
        ))}
      </div>
      <div className="tag-input-container">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => input.trim() && setShowSuggestions(filtered.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder={placeholder}
          className="tag-input"
        />
        {showSuggestions && (
          <ul className="tag-suggestions">
            {filtered.map((s, i) => (
              <li key={i} onMouseDown={() => addTag(s)}>{s}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
