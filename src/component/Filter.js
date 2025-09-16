import React from 'react';
import './Filter';

const Filter = ({ filters, onFilterChange }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value
    });
  };

  return (
    <div className="filter-container">
      <h3>Filter Movies</h3>
      <div className="filter-inputs">
        <div className="filter-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={filters.title}
            onChange={handleInputChange}
            placeholder="Search by title..."
          />
        </div>
        <div className="filter-group">
          <label htmlFor="rating">Minimum Rating:</label>
          <input
            type="number"
            id="rating"
            name="rating"
            min="0"
            max="10"
            value={filters.rating}
            onChange={handleInputChange}
            placeholder="0-10"
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;