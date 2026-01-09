import React from 'react';

function Button({ text }) {
  const buttonStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '4px',
    cursor: 'pointer'
  };

  return <button style={buttonStyle}>{text}</button>;
}

export default Button;

To reuse inside Card.jsx:

import Button from './Button';
<Button text={buttonText} />

