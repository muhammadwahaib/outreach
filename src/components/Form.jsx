import React from 'react';

/**
 * Reusable Form Field Component
 * 
 * Usage:
 * <FormField
 *   label="Email"
 *   type="email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   required
 * />
 */
export function FormField({ label, type = 'text', value, onChange, required = false, options = null, ...props }) {
  return (
    <div style={{ marginBottom: '15px' }}>
      <label>
        {label} {required && <span style={{ color: 'red' }}>*</span>}
      </label>
      {options ? (
        <select
          value={value}
          onChange={onChange}
          required={required}
          style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          {...props}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          value={value}
          onChange={onChange}
          required={required}
          rows={props.rows || 4}
          style={{ width: '100%', padding: '8px', marginTop: '5px', fontFamily: 'inherit' }}
          {...props}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          {...props}
        />
      )}
    </div>
  );
}

/**
 * Form Button Group Component
 */
export function FormButtons({ onCancel, onSubmit, submitLabel = 'Submit', cancelLabel = 'Cancel' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          style={{ padding: '10px 20px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {cancelLabel}
        </button>
      )}
      <button
        type="submit"
        onClick={onSubmit}
        style={{ padding: '10px 20px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        {submitLabel}
      </button>
    </div>
  );
}


