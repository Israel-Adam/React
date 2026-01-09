import React from 'react';
import Navbar from './Navbar'.;
import Card from './Card';
import User from './User';

function App() {
  const appStyle = {
    fontFamily: 'Arial, sans-serif',
    padding: '20px'
  };

  const sectionStyle = {
    display: 'flex',
    gap: '20px',
    marginTop: '20px'
  };

  return (
    <div style={appStyle}>
      <Navbar logoText="MyWebsite" menu1="Home" menu2="About" menu3="Contact" />

      <div style={sectionStyle}>
        <Card title="React Basics" description="Learn components and props." buttonText="Read More" />
        <Card title="Advanced React" description="Hooks, Context, and more." buttonText="Explore" />
      </div>

      <div style={sectionStyle}>
        <User name="Alice Johnson" email="alice@example.com" role="Admin" />
        <User name="Bob Smith" email="bob@example.com" role="Editor" />
      </div>
    </div>
  );
}

export default App;