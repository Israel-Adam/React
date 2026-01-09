import React from 'react';

function Card({ title, description, buttonText }) {
  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '15px',
    width: '250px',
    textAlign: 'center',
    margin: '10px'
  };

  const buttonStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '4px',
    cursor: 'pointer'
  };

  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p>{description}</p>
      <button style={buttonStyle}>{buttonText}</button>
    </div>
  );
}

export default Card;