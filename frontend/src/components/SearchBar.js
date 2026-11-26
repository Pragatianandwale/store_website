import React from 'react';
import '../styles/Components.css';

const SearchBar = ({ filters, onFilterChange, onSearch }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch();
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      {filters.name !== undefined && (
        <input
          type="text"
          name="name"
          placeholder="Search by name..."
          value={filters.name}
          onChange={handleChange}
        />
      )}
      
      {filters.email !== undefined && (
        <input
          type="text"
          name="email"
          placeholder="Search by email..."
          value={filters.email}
          onChange={handleChange}
        />
      )}
      
      {filters.address !== undefined && (
        <input
          type="text"
          name="address"
          placeholder="Search by address..."
          value={filters.address}
          onChange={handleChange}
        />
      )}
      
      {filters.role !== undefined && (
        <select name="role" value={filters.role} onChange={handleChange}>
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="store_owner">Store Owner</option>
        </select>
      )}
      
      <button type="submit" className="btn btn-primary">Search</button>
    </form>
  );
};

export default SearchBar;
