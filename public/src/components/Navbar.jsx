import React from 'react';

function Navbar({ logoText, menu1, menu2, menu3 }) {
  const navbarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#282c34',
    color: 'white',
    padding: '10px 20px'
  };

  const ulStyle = {
    listStyle: 'none',
    display: 'flex',
    gap: '15px',
    margin: 0,
    padding: 0
  };

  return (
    <nav style={navbarStyle}>
      <h2>{logoText}</h2>
      <ul style={ulStyle}>
        <li>{menu1}</li>
        <li>{menu2}</li>
        <li>{menu3}</li>
      </ul>
    </nav>
  );
}

export default Navbar;