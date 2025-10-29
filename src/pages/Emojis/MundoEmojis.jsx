import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MundoEmojis.css';

const MundoEmojis = () => {
  const [emocionSeleccionada, setEmocionSeleccionada] = useState(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [emocionesGuardadas, setEmocionesGuardadas] = useState([]);

  // Cargar emociones guardadas desde localStorage al iniciar
  useEffect(() => {
    const emocionesGuardadasStorage = localStorage.getItem('emocionesGuardadas');
    if (emocionesGuardadasStorage) {
      setEmocionesGuardadas(JSON.parse(emocionesGuardadasStorage));
    }
  }, []);

  // Guardar emociones en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('emocionesGuardadas', JSON.stringify(emocionesGuardadas));
  }, [emocionesGuardadas]);

  const emociones = [
    {
      id: 1,
      nombre: "Feliz",
      emoji: "😊",
      color: "var(--accent-yellow)",
      mensaje: "¡Qué alegría verte sonreír! La felicidad es contagiosa 🌟",
      actividades: [
        "Baila tu canción favorita",
        "Dibuja algo que te haga feliz",
        "Cuéntale a alguien por qué estás contento"
      ]
    },
    {
      id: 2,
      nombre: "Triste",
      emoji: "😢",
      color: "var(--accent-blue)",
      mensaje: "Los días tristes también pasan. Te mando un abrazo grande 🤗",
      actividades: [
        "Escucha música que te guste",
        "Dibuja cómo te sientes",
        "Escribe en tu diario mágico"
      ]
    },
    {
      id: 3,
      nombre: "Enojado",
      emoji: "😠",
      color: "var(--accent-pink)",
      mensaje: "Respira profundo... ¡Tú puedes calmarte! 🌬️",
      actividades: [
        "Aprieta y suelta tus manos 5 veces",
        "Dibuja rayos y tormentas",
        "Salta como un superhéroe"
      ]
    },
    {
      id: 4,
      nombre: "Asustado",
      emoji: "😨",
      color: "var(--primary-purple)",
      mensaje: "Eres más valiente de lo que crees. ¡Tú puedes! 🦸",
      actividades: [
        "Imagina tu poder especial",
        "Dibuja tu miedo y luego tíralo",
        "Habla con alguien de confianza"
      ]
    },
    {
      id: 5,
      nombre: "Emocionado",
      emoji: "🤩",
      color: "var(--accent-green)",
      mensaje: "¡WOW! La emoción es energía para crear cosas increíbles ✨",
      actividades: [
        "Planifica algo divertido",
        "Crea una lista de cosas emocionantes",
        "Comparte tu emoción con amigos"
      ]
    },
    {
      id: 6,
      nombre: "Cansado",
      emoji: "😴",
      color: "var(--primary-light)",
      mensaje: "Tu cuerpo te pide descanso. Escúchalo, superhéroe 💫",
      actividades: [
        "Descansa 5 minutos cerrando los ojos",
        "Toma un vaso de agua",
        "Haz respiraciones profundas"
      ]
    },
    {
      id: 7,
      nombre: "Sorprendido",
      emoji: "😲",
      color: "var(--accent-yellow)",
      mensaje: "¡La sorpresa hace la vida más divertida! 🎉",
      actividades: [
        "Dibuja algo sorprendente",
        "Crea tu propia historia mágica",
        "Comparte tu sorpresa con alguien"
      ]
    },
    {
      id: 8,
      nombre: "Amoroso",
      emoji: "😍",
      color: "var(--accent-pink)",
      mensaje: "El amor que sientes hace el mundo más bonito 💖",
      actividades: [
        "Dibuja un corazón gigante",
        "Escribe una carta de amor",
        "Haz un regalo especial"
      ]
    },
    {
      id: 9,
      nombre: "Curioso",
      emoji: "🤔",
      color: "var(--accent-blue)",
      mensaje: "¡La curiosidad es el motor del aprendizaje! 🚀",
      actividades: [
        "Haz una pregunta interesante",
        "Investiga sobre algo nuevo",
        "Explora un lugar diferente"
      ]
    },
    {
      id: 10,
      nombre: "Agradecido",
      emoji: "🙏",
      color: "var(--accent-green)",
      mensaje: "La gratitud llena el corazón de alegría ✨",
      actividades: [
        "Escribe 3 cosas por las que estés agradecido",
        "Dale las gracias a alguien especial",
        "Dibuja algo que aprecies mucho"
      ]
    }
  ];

  const seleccionarEmocion = (emocion) => {
    setEmocionSeleccionada(emocion);
    setMostrarResultado(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reiniciarSeleccion = () => {
    setEmocionSeleccionada(null);
    setMostrarResultado(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const guardarEmocion = () => {
    if (emocionSeleccionada) {
      const nuevaEmocionGuardada = {
        ...emocionSeleccionada,
        id: Date.now(), // ID único basado en timestamp
        fecha: new Date().toLocaleDateString('es-ES'),
        hora: new Date().toLocaleTimeString('es-ES', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      };
      
      setEmocionesGuardadas(prev => [nuevaEmocionGuardada, ...prev]);
      alert(`¡Emoción ${emocionSeleccionada.nombre} guardada exitosamente! 💫`);
    }
  };

  const eliminarEmocion = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta emoción?')) {
      setEmocionesGuardadas(prev => prev.filter(emocion => emocion.id !== id));
    }
  };

  const limpiarTodasLasEmociones = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar TODAS tus emociones guardadas?')) {
      setEmocionesGuardadas([]);
    }
  };

  return (
    <div className="mundo-emojis-container">
      {/* Header */}
      <header className="emojis-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button">
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Mundo de Emojis</h1>
            <div className="header-emoji">😊🎭</div>
          </div>
          <div className="header-stats">
            <div className="stat">
              🌟 Emociones Guardadas: {emocionesGuardadas.length}
              {emocionesGuardadas.length > 0 && (
                <button 
                  className="limpiar-todo-btn"
                  onClick={limpiarTodasLasEmociones}
                  title="Eliminar todas las emociones"
                >
                  🗑️
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="emojis-main">
        {!mostrarResultado ? (
          <>
            {/* Sección de Bienvenida */}
            <section className="welcome-section">
              <div className="welcome-content">
                <div className="welcome-emoji">👋</div>
                <h2>¿Cómo te sientes hoy?</h2>
                <p className="welcome-subtitle">Selecciona el emoji que mejor represente tu emoción en este momento</p>
                
                <div className="instruction-cards">
                  <div className="instruction-card">
                    <div className="instruction-emoji">1️⃣</div>
                    <p>Elige tu emoción</p>
                  </div>
                  <div className="instruction-card">
                    <div className="instruction-emoji">2️⃣</div>
                    <p>Descubre tu mensaje especial</p>
                  </div>
                  <div className="instruction-card">
                    <div className="instruction-emoji">3️⃣</div>
                    <p>Guarda tu emoción</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Grid de Emociones */}
            <section className="emociones-section">
              <div className="section-container">
                <div className="section-title">
                  <h3>Selecciona tu emoción</h3>
                  <div className="title-decoration">✨</div>
                </div>
                <div className="emociones-grid-compact">
                  {emociones.map(emocion => (
                    <button
                      key={emocion.id}
                      className="emocion-card-white"
                      onClick={() => seleccionarEmocion(emocion)}
                    >
                      <div 
                        className="emocion-emoji-compact"
                        style={{ color: emocion.color }}
                      >
                        {emocion.emoji}
                      </div>
                      <div className="emocion-nombre-compact">{emocion.nombre}</div>
                      <div className="emocion-hover-effect-white"></div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Historial de Emociones Guardadas */}
            {emocionesGuardadas.length > 0 && (
              <section className="historial-section">
                <div className="section-container">
                  <div className="section-title">
                    <h3>Tu Historial de Emociones</h3>
                    <div className="title-decoration">📚</div>
                  </div>
                  <div className="historial-grid">
                    {emocionesGuardadas.slice(0, 6).map((emocion) => (
                      <div key={emocion.id} className="emocion-historial-card">
                        <div 
                          className="emocion-historial-emoji"
                          style={{ color: emocion.color }}
                        >
                          {emocion.emoji}
                        </div>
                        <div className="emocion-historial-info">
                          <div className="emocion-historial-nombre">{emocion.nombre}</div>
                          <div className="emocion-historial-fecha">
                            {emocion.fecha} a las {emocion.hora}
                          </div>
                        </div>
                        <button 
                          className="eliminar-emocion-btn"
                          onClick={() => eliminarEmocion(emocion.id)}
                          title="Eliminar esta emoción"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                  {emocionesGuardadas.length > 6 && (
                    <div className="mas-emociones">
                      +{emocionesGuardadas.length - 6} emociones más...
                    </div>
                  )}
                </div>
              </section>
            )}
          </>
        ) : (
          /* Resultado de la Selección */
          <section className="resultado-section">
            <div className="section-container">
              <div className="resultado-header">
                <button className="back-button-large" onClick={reiniciarSeleccion}>
                  <span className="back-arrow">←</span>
                  Elegir otra emoción
                </button>
                
                <div className="selected-emotion-display">
                  <div 
                    className="emotion-circle-white"
                    style={{ borderColor: emocionSeleccionada.color }}
                  >
                    <span style={{ color: emocionSeleccionada.color }}>
                      {emocionSeleccionada.emoji}
                    </span>
                  </div>
                  <div className="emotion-title">
                    <h2>¡Seleccionaste</h2>
                    <h2 
                      className="emotion-name"
                      style={{ color: emocionSeleccionada.color }}
                    >
                      {emocionSeleccionada.nombre}!
                    </h2>
                  </div>
                </div>
              </div>

              <div className="resultado-content">
                {/* Mensaje Especial */}
                <div className="info-card mensaje-especial">
                  <div className="card-header">
                    <span 
                      className="card-icon"
                      style={{ color: emocionSeleccionada.color }}
                    >
                      💫
                    </span>
                    <h3>Tu Mensaje Especial</h3>
                  </div>
                  <div className="card-content">
                    <p>{emocionSeleccionada.mensaje}</p>
                  </div>
                </div>

                {/* Actividades Sugeridas */}
                <div className="info-card actividades-sugeridas">
                  <div className="card-header">
                    <span 
                      className="card-icon"
                      style={{ color: emocionSeleccionada.color }}
                    >
                      🎯
                    </span>
                    <h3>Actividades Mágicas para Ti</h3>
                  </div>
                  <div className="card-content">
                    <div className="actividades-grid">
                      {emocionSeleccionada.actividades.map((actividad, index) => (
                        <div key={index} className="actividad-card">
                          <div 
                            className="actividad-number"
                            style={{ background: emocionSeleccionada.color }}
                          >
                            {index + 1}
                          </div>
                          <div className="actividad-text">{actividad}</div>
                          <div 
                            className="actividad-decoration"
                            style={{ color: emocionSeleccionada.color }}
                          >
                            ✨
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Botón para Guardar Emoción */}
                <div className="action-section">
                  <button 
                    className="guardar-emocion-btn"
                    style={{ background: emocionSeleccionada.color }}
                    onClick={guardarEmocion}
                  >
                    <span className="btn-icon">💾</span>
                    Guardar Mi Emoción
                    <span className="btn-icon">⭐</span>
                  </button>
                  <p className="action-info">
                    Guarda esta emoción para recordar cómo te sentiste hoy
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="emojis-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🌟 Mundo de Emojis</div>
            <p>Expresando emociones, creciendo felices</p>
          </div>
          <div className="footer-info">
            <span className="footer-emoji">😊</span>
            <span>Tu espacio seguro para expresarte</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MundoEmojis;