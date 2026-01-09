import React from 'react';

/**
 * Reusable Table Component
 * 
 * Usage:
 * <Table
 *   columns={[
 *     { key: 'name', label: 'Name' },
 *     { key: 'email', label: 'Email' }
 *   ]}
 *   data={items}
 *   renderRow={(item) => (
 *     <tr key={item.id}>
 *       <td>{item.name}</td>
 *       <td>{item.email}</td>
 *     </tr>
 *   )}
 * />
 */
export default function Table({ columns, data, renderRow, emptyMessage = 'No data available' }) {
  if (!data || data.length === 0) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col.key}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => renderRow(item, index))}
      </tbody>
    </table>
  );
}


