import React, { useState } from 'react';
import '../Addmovieform.css';

const AddMovieForm = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: '',
    trailerLink: ''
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
        rating: '',
        trailerLink: ''
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="add-movie-form">
      <h2>Add New Movie</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Poster URL:</label>
          <input
            type="url"
            name="posterURL"
            value={formData.posterURL}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Trailer Embed URL:</label>
          <input
            type="url"
            name="trailerLink"
            value={formData.trailerLink}
            onChange={handleInputChange}
            placeholder="https://www.youtube.com/embed/..."
            required
          />
        </div>
        <div className="form-group">
          <label>Rating (0-10):</label>
          <input
            type="number"
            name="rating"
            min="0"
            max="10"
            step="0.1"
            value={formData.rating}
            onChange={handleInputChange}
            required
          />
        </div>
        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
};

export default AddMovieForm;