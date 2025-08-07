import React, { useState, useEffect } from 'react';
import './Game.css';
import Board from './Board';
import Controls from './Controls';
import { createDeck, shuffleDeck, dealCards, handleCardMove, handleStockClick } from '../utils/gameLogic';

function Game() {
  const [gameState, setGameState] = useState(null);
  const [history, setHistory] = useState([]);

  const startGame = () => {
    const deck = createDeck();
    const shuffledDeck = shuffleDeck(deck);
    const initialGameState = dealCards(shuffledDeck);
    setGameState(initialGameState);
    setHistory([]);
  };

  useEffect(() => {
    startGame();
  }, []);

  const updateGameState = (newGameState) => {
    setHistory([...history, gameState]);
    setGameState(newGameState);
  };

  const handleDrop = (item, destinationPileType, destinationPileIndex) => {
    const { card, source } = item;
    const newGameState = handleCardMove(gameState, card, source, destinationPileType, destinationPileIndex);
    if (newGameState) {
      updateGameState(newGameState);
    }
  };

  const onStockClick = () => {
    const newGameState = handleStockClick(gameState);
    updateGameState(newGameState);
  };

  const handleNewGame = () => {
    startGame();
  };

  const handleUndo = () => {
    if (history.length > 0) {
      const previousGameState = history[history.length - 1];
      setGameState(previousGameState);
      setHistory(history.slice(0, history.length - 1));
    }
  };

  if (!gameState) {
    return <div>Loading...</div>;
  }

  return (
    <div className="game">
      <Controls onNewGame={handleNewGame} onUndo={handleUndo} />
      <Board gameState={gameState} onDrop={handleDrop} onStockClick={onStockClick} />
    </div>
  );
}

export default Game;
