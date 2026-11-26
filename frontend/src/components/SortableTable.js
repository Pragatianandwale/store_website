import React, { useState } from 'react';
import '../styles/Components.css';

const SortableTable = ({ columns, data, onSort }) => {
  const [sortConfig, setSortConfig] = useState({ sortBy: '', sortOrder: 'ASC' });

  const handleSort = (columnKey) => {
    const newOrder = sortConfig.sortBy === columnKey && sortConfig.sortOrder === 'ASC' ? 'DESC' : 'ASC';
    setSortConfig({ sortBy: columnKey, sortOrder: newOrder });
    if (onSort) {
      onSort(columnKey, newOrder);
    }
  };

  return (
    <div className="table-container">
      <table className="sortable-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() => column.sortable && handleSort(column.key)}
                className={column.sortable ? 'sortable' : ''}
              >
                {column.label}
                {column.sortable && sortConfig.sortBy === column.key && (
                  <span className="sort-arrow">
                    {sortConfig.sortOrder === 'ASC' ? ' ↑' : ' ↓'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="no-data">
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={index}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SortableTable;
