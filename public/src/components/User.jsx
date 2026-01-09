import React from 'react';

function User({ name, email, role }) {
  const userStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '10px',
    width: '220px',
    margin: '10px',
    backgroundColor: '#f9f9f9'
  };

  const roleStyle = {
    fontWeight: 'bold',
    color: '#333'
  };

  return (
    <div style={userStyle}>
      <h4>{name}</h4>
      <p>{email}</p>
      <p style={roleStyle}>{role}</p>
    </div>
  );
}

export default User;