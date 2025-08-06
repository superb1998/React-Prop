import React from 'react';
import { Card } from 'react-bootstrap';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  const cardStyle = {
    width: '18rem',
    margin: '15px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease-in-out',
    border: '2px solid #007bff',
    borderRadius: '15px'
  };

  const imageStyle = {
    height: '250px',
    objectFit: 'cover'
  };

  const headerStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    padding: '10px'
  };

  const jerseyStyle = {
    backgroundColor: '#28a745',
    color: 'white',
    padding: '5px 10px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: 'bold'
  };

  const teamStyle = {
    color: '#007bff',
    fontWeight: 'bold',
    fontSize: '16px'
  };

  return (
    <Card 
      style={cardStyle}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <Card.Header style={headerStyle}>
        {name}
      </Card.Header>
      <Card.Img variant="top" src={imageUrl} style={imageStyle} />
      <Card.Body>
        <Card.Text>
          <strong style={teamStyle}>{team}</strong>
        </Card.Text>
        <Card.Text>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>
        <Card.Text>
          <strong>Age:</strong> {age} years old
        </Card.Text>
        <Card.Text>
          <strong>Jersey Number:</strong>{' '}
          <span style={jerseyStyle}>#{jerseyNumber}</span>
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Default props
Player.defaultProps = {
  name: 'Unknown Player',
  team: 'Free Agent',
  nationality: 'Unknown',
  jerseyNumber: 0,
  age: 0,
  imageUrl: 'https://via.placeholder.com/300x400?text=No+Image'
};

export default Player;
