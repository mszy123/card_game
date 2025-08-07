import React, { useState } from 'react';
import './Card.css';
import { useDrag } from 'react-dnd';
import { ItemTypes } from '../utils/constants';

const CARD_COLORS = {
  'H': 'red', 'D': 'red', 'C': 'black', 'S': 'black'
};

function Card({ card, pile, pileIndex, cardIndex }) {
  const [imageError, setImageError] = useState(false);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.CARD,
    item: { card, source: { pile, pileIndex, cardIndex } },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  if (!card.revealed) {
    return <div className="card-back"></div>;
  }

  const cardColor = CARD_COLORS[card.suit];
  const imageUrl = `/assets/cards/${card.rank}${card.suit}.png`;

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div
      ref={drag}
      className={`card ${cardColor}`}
      style={{
        opacity: isDragging ? 0.5 : 1,
      }}
    >
      {!imageError ? (
        <img src={imageUrl} alt={`${card.rank} of ${card.suit}`} onError={handleImageError} style={{ width: '100%', height: '100%' }} />
      ) : (
        `${card.rank}${card.suit}`
      )}
    </div>
  );
}

export default Card;
