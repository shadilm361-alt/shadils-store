import React from 'react';
import { useNavigate } from 'react-router-dom';
import './GameGrid.css';

const GameGrid = ({ games, title = "Recommended for you" }) => {
  const navigate = useNavigate();

  return (
    <div className="game-grid-container">
      <h2 className="section-title">{title}</h2>
      <div className="game-grid">
        {games.map((game) => (
          <div key={game.id} className="game-grid-item" onClick={() => navigate(`/game/${game.id}`)} style={{ cursor: 'pointer' }}>
            <div className="grid-icon-wrapper">
              {/* Play Store specific rounded square shape */}
              <div className="grid-icon-mask">
                <img src={game.iconPath} alt={game.title} className="grid-icon" />
              </div>
            </div>
            <div className="grid-meta">
              <h3 className="grid-title">{game.title.split(',')[0]}</h3>
              <div className="grid-rating">
                {game.rating} <span className="star-icon">★</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GameGrid;
