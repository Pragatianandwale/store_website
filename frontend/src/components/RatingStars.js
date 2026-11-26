import React from 'react';
import '../styles/Components.css';

const RatingStars = ({ rating, onChange, readonly = false }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating-stars">
      {stars.map((star) => (
        <span
          key={star}
          className={`star ${star <= rating ? 'filled' : ''} ${!readonly ? 'clickable' : ''}`}
          onClick={() => !readonly && onChange && onChange(star)}
        >
          ★
        </span>
      ))}
      {rating > 0 && <span className="rating-value">({rating})</span>}
    </div>
  );
};

export default RatingStars;
