import React from 'react';
import './Foundation.css';
import Card from './Card';
import { useDrop } from 'react-dnd';
import { ItemTypes } from '../utils/constants';

function FoundationPile({ pile, pileIndex, onDrop }) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.CARD,
    drop: (item) => onDrop(item, 'foundation', pileIndex),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div ref={drop} className="pile" style={{ backgroundColor: isOver ? 'lightgreen' : 'transparent' }}>
      {pile.length > 0 && <Card card={pile[pile.length - 1]} pile="foundation" pileIndex={pileIndex} cardIndex={pile.length - 1} />}
    </div>
  );
}

function Foundation({ piles, onDrop }) {
  return (
    <div className="foundation">
      {piles.map((pile, index) => (
        <FoundationPile key={index} pile={pile} pileIndex={index} onDrop={onDrop} />
      ))}
    </div>
  );
}

export default Foundation;
