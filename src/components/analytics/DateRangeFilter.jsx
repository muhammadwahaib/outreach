import React from 'react';

export default function DateRangeFilter({ value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
      <label style={{ 
        fontSize: 'var(--font-size-sm)', 
        color: 'var(--text-secondary)',
        fontWeight: 'var(--font-weight-medium)'
      }}>
        Time Range:
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          padding: 'var(--spacing-sm) var(--spacing-md)',
          fontSize: 'var(--font-size-sm)',
          fontFamily: 'var(--font-family)',
          color: 'var(--text-primary)',
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius)',
          cursor: 'pointer'
        }}
      >
        <option value="1">Last 24 Hours</option>
        <option value="7">Last 7 Days</option>
        <option value="30">Last 30 Days</option>
        <option value="90">Last 90 Days</option>
        <option value="all">All Time</option>
      </select>
    </div>
  );
}
