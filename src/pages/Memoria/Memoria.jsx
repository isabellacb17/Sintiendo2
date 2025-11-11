import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Memoria.css';

const Memoria = () => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Emociones para el juego
  const emotions = [
    { id: 1, name: "Feliz", emoji: "😊", color: "#FFD93D", bgColor: "#FFF9C4" },
    { id: 2, name: "Triste", emoji: "😢", color: "#4FC3F7", bgColor: "#E1F5FE" },
    { id: 3, name: "Enojado", emoji: "😠", color: "#FF6B6B", bgColor: "#FFEBEE" },
    { id: 4, name: "Emocionado", emoji: "🤩", color: "#FF9F1C", bgColor: "#FFF3E0" },
    { id: 5, name: "Sorprendido", emoji: "😲", color: "#6BCF7F", bgColor: "#E8F5E8" },
    { id: 6, name: "Agradecido", emoji: "🙏", color: "#8B5CF6", bgColor: "#F3E5F5" },
    { id: 7, name: "Cansado", emoji: "😴", color: "#78909C", bgColor: "#ECEFF1" },
    { id: 8, name: "Curioso", emoji: "🤔", color: "#FFA726", bgColor: "#FFF3E0" }
  ];

  // Inicializar el juego
  const initializeGame = () => {
    const gameCards = [...emotions, ...emotions]
      .map((card, index) => ({
        ...card,
        uniqueId: index,
        isFlipped: false
      }))
      .sort(() => Math.random() - 0.5);

    setCards(gameCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setGameCompleted(false);
  };

  // Manejar clic en carta
  const handleCardClick = (clickedCard) => {
    if (isProcessing || flippedCards.length >= 2 || matchedCards.includes(clickedCard.uniqueId)) {
      return;
    }

    const newFlippedCards = [...flippedCards, clickedCard.uniqueId];
    setFlippedCards(newFlippedCards);

    const updatedCards = cards.map(card =>
      card.uniqueId === clickedCard.uniqueId ? { ...card, isFlipped: true } : card
    );
    setCards(updatedCards);

    if (newFlippedCards.length === 2) {
      setIsProcessing(true);
      setMoves(prev => prev + 1);

      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(card => card.uniqueId === firstId);
      const secondCard = cards.find(card => card.uniqueId === secondId);

      if (firstCard.id === secondCard.id) {
        // Coincidencia encontrada
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
        setIsProcessing(false);

        // Verificar si el juego está completo
        if (matchedCards.length + 2 === cards.length) {
          setTimeout(() => setGameCompleted(true), 500);
        }
      } else {
        // No coinciden, voltear de nuevo
        setTimeout(() => {
          const resetCards = cards.map(card =>
            newFlippedCards.includes(card.uniqueId) && !matchedCards.includes(card.uniqueId)
              ? { ...card, isFlipped: false }
              : card
          );
          setCards(resetCards);
          setFlippedCards([]);
          setIsProcessing(false);
        }, 1000);
      }
    }
  };

  // Efecto para inicializar el juego
  useEffect(() => {
    initializeGame();
  }, []);

  // Renderizar carta individual
  const renderCard = (card) => {
    const isFlipped = flippedCards.includes(card.uniqueId) || matchedCards.includes(card.uniqueId);
    const isMatched = matchedCards.includes(card.uniqueId);

    return (
      <div
        key={card.uniqueId}
        className={`memory-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
        onClick={() => handleCardClick(card)}
        style={{ '--card-color': card.color, '--card-bg': card.bgColor }}
      >
        <div className="card-inner">
          <div className="card-front">
            <div className="card-emoji">❓</div>
            <div className="card-question">¿Qué emoción?</div>
          </div>
          <div className="card-back">
            <div className="card-emoji">{card.emoji}</div>
            <div className="card-name">{card.name}</div>
            <div className="card-glow" style={{ background: card.color }}></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="memoria-container">
      {/* Header */}
      <header className="memoria-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button">
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Juego de Memoria Emocional</h1>
            <div className="header-emoji">🧠🎮</div>
          </div>
          <div className="header-stats">
            <div className="stat">
              <span className="stat-icon">🔄</span>
              <span className="stat-value">{moves}</span>
              <span className="stat-label">Movimientos</span>
            </div>
            <div className="stat">
              <span className="stat-icon">⭐</span>
              <span className="stat-value">{matchedCards.length / 2}</span>
              <span className="stat-label">Parejas</span>
            </div>
          </div>
        </div>
      </header>

      <main className="memoria-main">
        {/* Sección de Bienvenida */}
        <section className="welcome-section">
          <div className="welcome-content">
            <div className="welcome-emoji">🎯</div>
            <h2>Encuentra las Parejas de Emociones</h2>
            <p className="welcome-subtitle">
              Voltea las cartas y encuentra las emociones que coinciden. ¡Descubre todos los sentimientos!
            </p>
          </div>
        </section>

        {/* Controles del Juego */}
        <section className="game-controls">
          <button className="restart-btn" onClick={initializeGame}>
            <span className="btn-emoji">🔄</span>
            Reiniciar Juego
          </button>
          <div className="game-info">
            <div className="info-item">
              <span className="info-emoji">🎯</span>
              <span>Encuentra 8 parejas</span>
            </div>
            <div className="info-item">
              <span className="info-emoji">⚡</span>
              <span>Menos movimientos = Más puntos</span>
            </div>
          </div>
        </section>

        {/* Tablero de Juego */}
        <section className="game-section">
          <div className="game-container">
            <div className="memory-grid">
              {cards.map(renderCard)}
            </div>
          </div>
        </section>

        {/* Mensaje de Felicitaciones */}
        {gameCompleted && (
          <div className="completion-overlay">
            <div className="completion-card">
              <div className="celebration-emoji">🎉</div>
              <h3>¡Felicidades! 🏆</h3>
              <p className="completion-message">
                Has completado el juego de memoria emocional
              </p>
              <div className="completion-stats">
                <div className="completion-stat">
                  <span className="stat-number">{moves}</span>
                  <span className="stat-text">movimientos</span>
                </div>
                <div className="completion-stat">
                  <span className="stat-number">{matchedCards.length / 2}</span>
                  <span className="stat-text">parejas encontradas</span>
                </div>
              </div>
              <div className="completion-actions">
                <button className="completion-btn play-again" onClick={initializeGame}>
                  <span className="btn-emoji">🔄</span>
                  Jugar Otra Vez
                </button>
                <Link to="/index-nino" className="completion-btn back-home">
                  <span className="btn-emoji">🏠</span>
                  Volver al Inicio
                </Link>
              </div>
              <div className="fireworks">
                <div className="firework"></div>
                <div className="firework"></div>
                <div className="firework"></div>
              </div>
            </div>
          </div>
        )}

        {/* Sección de Instrucciones */}
        <section className="instructions-section">
          <div className="instructions-card">
            <h3>💡 Cómo Jugar</h3>
            <div className="instructions-grid">
              <div className="instruction-item">
                <div className="instruction-emoji">👆</div>
                <div className="instruction-text">
                  <strong>Haz clic</strong> en las cartas para voltearlas
                </div>
              </div>
              <div className="instruction-item">
                <div className="instruction-emoji">🎯</div>
                <div className="instruction-text">
                  <strong>Encuentra parejas</strong> de emociones iguales
                </div>
              </div>
              <div className="instruction-item">
                <div className="instruction-emoji">⚡</div>
                <div className="instruction-text">
                  <strong>Completa el juego</strong> con la menor cantidad de movimientos
                </div>
              </div>
              <div className="instruction-item">
                <div className="instruction-emoji">🧠</div>
                <div className="instruction-text">
                  <strong>Aprende</strong> sobre diferentes emociones
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Emociones */}
        <section className="emotions-info">
          <div className="emotions-card">
            <h3>🌟 Emociones que Aprenderás</h3>
            <div className="emotions-grid">
              {emotions.map(emotion => (
                <div key={emotion.id} className="emotion-item">
                  <div 
                    className="emotion-emoji-large"
                    style={{ color: emotion.color }}
                  >
                    {emotion.emoji}
                  </div>
                  <div className="emotion-name">{emotion.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="memoria-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🧠 Memoria Emocional</div>
            <p>Aprendiendo sobre sentimientos jugando</p>
          </div>
          <div className="footer-info">
            <span className="footer-emoji">✨</span>
            <span>¡Tu mente es poderosa!</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Memoria;