import React from 'react';
import './Board.css';
import Foundation from './Foundation';
import Tableau from './Tableau';
import Stock from './Stock';
import Waste from './Waste';

function Board({ gameState, onDrop, onStockClick }) {
  return (
    <div className="board">
      <div className="top-piles">
        <Stock pile={gameState.stock} onStockClick={onStockClick} />
        <Waste pile={gameState.waste} />
        <Foundation piles={gameState.foundation} onDrop={onDrop} />
      </div>
      <Tableau piles={gameState.tableau} onDrop={onDrop} />
    </div>
  );
}

export default Board;
