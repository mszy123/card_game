import React from 'react';
import './Controls.css';

function Controls({ onNewGame, onUndo }) {
  return (
    <div className="controls">
      <button onClick={onNewGame}>New Game</button>
      <button onClick={onUndo}>Undo</button>
    </div>
  );
}

export default Controls;
