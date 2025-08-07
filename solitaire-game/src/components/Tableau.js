import React from 'react';
import './Tableau.css';
import Card from './Card';
import { useDrop } from 'react-dnd';
import { ItemTypes } from '../utils/constants';

function TableauPile({ pile, pileIndex, onDrop }) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.CARD,
    drop: (item) => onDrop(item, 'tableau', pileIndex),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div ref={drop} className="pile" style={{ backgroundColor: isOver ? 'lightgreen' : 'transparent' }}>
      {pile.map((card, cardIndex) => (
        <Card key={cardIndex} card={card} pile="tableau" pileIndex={pileIndex} cardIndex={cardIndex} />
      ))}
    </div>
  );
}


function Tableau({ piles, onDrop }) {
  return (
    <div className="tableau">
      {piles.map((pile, index) => (
        <TableauPile key={index} pile={pile} pileIndex={index} onDrop={onDrop} />
      ))}
    </div>
  );
}

export default Tableau;
