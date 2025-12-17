import React from 'react';

const LabCard = ({ lab, onView }) => (
  <div className="lab-card">
    <div className="card-media">
      <img src={lab.image} alt={lab.name} className="card-image" />
      <div className="card-overlay">
        <h3 className="card-title">{lab.name}</h3>
        <button className="view-button" onClick={() => onView(lab)}>
          View Details
          <svg xmlns="http://www.w3.org/2000/svg" className="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
);

export default LabCard; 