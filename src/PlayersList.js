import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Player from './Player';
import players from './players';

const PlayersList = () => {
  const containerStyle = {
    marginTop: '20px',
    marginBottom: '20px'
  };

  const titleStyle = {
    textAlign: 'center',
    color: '#007bff',
    marginBottom: '30px',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
  };

  return (
    <Container style={containerStyle}>
      <h1 style={titleStyle}>FIFA Player Cards</h1>
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3} className="d-flex justify-content-center">
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;
