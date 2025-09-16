import React, { useState } from 'react';
import './AddMovieForm';

const AddMovieForm = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.posterURL && formData.rating) {
      onAddMovie({
        ...formData,
        rating: parseFloat(formData.rating),
        id: Date.now() // Simple ID generation
      });
      setFormData({
        title: '',
        description: '',
        posterURL: '',
        rating: ''
      });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <h3>Add New Movie</h3>
      <div className="form-group">
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Movie Title"
          required
        />
      </div>
      <div className="form-group">
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          rows="3"
        />
      </div>
      <div className="form-group">
        <input
          type="url"
          name="posterURL"
          value={formData.posterURL}
          onChange={handleChange}
          placeholder="Poster URL"
          required
        />
      </div>
      <div className="form-group">
        <input
          type="number"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          placeholder="Rating (0-10)"
          min="0"
          max="10"
          step="0.1"
          required
        />
      </div>
      <button type="submit" className="add-btn">Add Movie</button>
    </form>
  );
};

export default AddMovieForm;