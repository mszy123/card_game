import React from 'react';
import './Stock.css';
import Card from './Card';

function Stock({ pile, onStockClick }) {
  return (
    <div className="stock" onClick={onStockClick}>
      {pile.length > 0 ? <div className="card-back"></div> : <div className="pile-empty"></div>}
    </div>
  );
}

export default Stock;
