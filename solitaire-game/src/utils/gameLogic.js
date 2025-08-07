export const SUITS = ['H', 'D', 'C', 'S'];
export const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

const RANK_VALUES = {
  'A': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13
};

const CARD_COLORS = {
  'H': 'red', 'D': 'red', 'C': 'black', 'S': 'black'
};

export const createDeck = () => {
  const deck = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank, revealed: false });
    }
  }
  return deck;
};

export const shuffleDeck = (deck) => {
  const shuffledDeck = [...deck];
  for (let i = shuffledDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
  }
  return shuffledDeck;
};

export const dealCards = (deck) => {
  const tableau = Array(7).fill(null).map(() => []);
  let remainingDeck = [...deck];

  for (let i = 0; i < 7; i++) {
    for (let j = i; j < 7; j++) {
      tableau[j].push(remainingDeck.pop());
    }
  }

  tableau.forEach(pile => {
    if (pile.length > 0) {
      pile[pile.length - 1].revealed = true;
    }
  });

  const stock = remainingDeck;
  const waste = [];
  const foundation = Array(4).fill(null).map(() => []);

  return { tableau, stock, waste, foundation };
};

const canMoveToTableau = (card, destinationPile) => {
  if (destinationPile.length === 0) {
    return card.rank === 'K';
  }
  const topCard = destinationPile[destinationPile.length - 1];
  return CARD_COLORS[card.suit] !== CARD_COLORS[topCard.suit] && RANK_VALUES[card.rank] === RANK_VALUES[topCard.rank] - 1;
};

const canMoveToFoundation = (card, destinationPile) => {
  if (destinationPile.length === 0) {
    return card.rank === 'A';
  }
  const topCard = destinationPile[destinationPile.length - 1];
  return card.suit === topCard.suit && RANK_VALUES[card.rank] === RANK_VALUES[topCard.rank] + 1;
};

export const handleCardMove = (gameState, card, source, destinationPileType, destinationPileIndex) => {
  const newGameState = JSON.parse(JSON.stringify(gameState)); // Deep copy

  const { pile: sourcePileType, pileIndex: sourcePileIndex, cardIndex: sourceCardIndex } = source;

  let sourcePile;
  if (sourcePileType === 'tableau') {
    sourcePile = newGameState.tableau[sourcePileIndex];
  } else if (sourcePileType === 'waste') {
    sourcePile = newGameState.waste;
  } else if (sourcePileType === 'foundation') {
    sourcePile = newGameState.foundation[sourcePileIndex];
  }

  let destinationPile;
  if (destinationPileType === 'tableau') {
    destinationPile = newGameState.tableau[destinationPileIndex];
  } else if (destinationPileType === 'foundation') {
    destinationPile = newGameState.foundation[destinationPileIndex];
  }

  if (destinationPileType === 'tableau' && !canMoveToTableau(card, destinationPile)) {
    return null; // Invalid move
  }

  if (destinationPileType === 'foundation' && !canMoveToFoundation(card, destinationPile)) {
    return null; // Invalid move
  }

  const cardsToMove = sourcePile.splice(sourceCardIndex);
  destinationPile.push(...cardsToMove);

  // Reveal the new top card of the source pile if it's a tableau pile
  if (sourcePileType === 'tableau' && sourcePile.length > 0) {
    sourcePile[sourcePile.length - 1].revealed = true;
  }

  return newGameState;
};

export const handleStockClick = (gameState) => {
  const newGameState = JSON.parse(JSON.stringify(gameState)); // Deep copy
  const { stock, waste } = newGameState;

  if (stock.length > 0) {
    const cardToMove = stock.pop();
    cardToMove.revealed = true;
    waste.push(cardToMove);
  } else if (waste.length > 0) {
    newGameState.stock = waste.reverse().map(card => ({ ...card, revealed: false }));
    newGameState.waste = [];
  }

  return newGameState;
};
