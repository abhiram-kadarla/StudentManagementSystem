import './InputField.css';

function InputField({ label, id, type = 'text', value, onChange, error, placeholder, min, max }) {
  return (
    <div className="input-field">
      <label htmlFor={id} className="input-field__label">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        max={max}
        className={`input-field__control${error ? ' input-field__control--error' : ''}`}
      />
      {error && (
        <span className="input-field__error">
          <span>⚠</span> {error}
        </span>
      )}
    </div>
  );
}

export default InputField;