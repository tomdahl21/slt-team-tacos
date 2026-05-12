export default function CheckboxGroup({ label, options, selected, onChange }) {
  const toggle = (value) => {
    if (selected.includes(value)) {
      onChange(selected.filter(v => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <fieldset className="checkbox-group">
      <legend>{label}</legend>
      <div className="checkbox-options">
        {options.map(opt => (
          <label key={opt} className="checkbox-label">
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => toggle(opt)}
            />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
