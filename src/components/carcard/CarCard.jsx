import React, { useState } from "react";
import "./CarCard.css";

const CarCard = ({ id, brand, model, year, price, type, image, onDelete, onEdit }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div className="car-card" onClick={() => setShowDetails(true)}>
        {image && <img src={image} alt={`${brand} ${model}`} />}
        <h3>
          {brand} {model}
        </h3>
        <p>Year: {year}</p>
        <p>Price: {price}</p>
        <p>Type: {type}</p>
        <div className="car-buttons">
          <button onClick={(e) => { e.stopPropagation(); setShowDetails(true); }}>
            View Details
          </button>
          <button className="delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(id); }}>
            Delete
          </button>
          <button onClick={(e) => { e.stopPropagation(); onEdit(); }}>
            Edit
          </button>
        </div>
      </div>

      {showDetails && (
        <div className="car-overlay">
          <div className="car-details">
            <button onClick={() => setShowDetails(false)}>X</button>
            <h2>
              {brand} {model}
            </h2>
            {image && <img src={image} alt={model} />}
            <p>Year: {year}</p>
            <p>Price: {price}</p>
            <p>Type: {type}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default CarCard;
