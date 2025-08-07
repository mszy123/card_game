import React from 'react';
import './Waste.css';
import Card from './Card';

function Waste({ pile }) {
  return (
    <div className="waste">
      {pile.length > 0 && <Card card={pile[pile.length - 1]} pile="waste" pileIndex={0} cardIndex={pile.length - 1} />}
    </div>
  );
}

export default Waste;
