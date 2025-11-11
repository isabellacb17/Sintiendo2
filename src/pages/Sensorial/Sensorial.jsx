import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Sensorial.css';

const Sensorial = () => {
  const [activeSense, setActiveSense] = useState(null);
  const [currentActivity, setCurrentActivity] = useState(null);
  const [completedActivities, setCompletedActivities] = useState([]);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState('inhale');
  const [breathCount, setBreathCount] = useState(0);

  // Actividades sensoriales organizadas por sentido
  const sensoryActivities = {
    vision: {
      title: "👀 Visión",
      color: "#4FC3F7",
      activities: [
        {
          id: 1,
          title: "Colores que Siento",
          description: "Elige colores que representen cómo te sientes ahora",
          emoji: "🎨",
          duration: "3-5 min"
        },
        {
          id: 2,
          title: "Sombras y Luces",
          description: "Observa cómo cambia la luz a tu alrededor",
          emoji: "💡",
          duration: "2-3 min"
        },
        {
          id: 3,
          title: "Formas Emocionales",
          description: "Dibuja formas que representen tus emociones",
          emoji: "🔺",
          duration: "4-6 min"
        }
      ]
    },
    hearing: {
      title: "👂 Audición",
      color: "#6BCF7F",
      activities: [
        {
          id: 4,
          title: "Sonidos de la Naturaleza",
          description: "Escucha y identifica sonidos a tu alrededor",
          emoji: "🌿",
          duration: "3-4 min"
        },
        {
          id: 5,
          title: "Ritmo Emocional",
          description: "Crea ritmos con tu cuerpo según cómo te sientes",
          emoji: "🥁",
          duration: "5-7 min"
        },
        {
          id: 6,
          title: "Silencio Consciente",
          description: "Presta atención al silencio y lo que sientes",
          emoji: "🤫",
          duration: "2-3 min"
        }
      ]
    },
    touch: {
      title: "✋ Tacto",
      color: "#FF9F1C",
      activities: [
        {
          id: 7,
          title: "Texturas Emocionales",
          description: "Toca diferentes objetos y describe lo que sientes",
          emoji: "🧵",
          duration: "4-5 min"
        },
        {
          id: 8,
          title: "Abrazo Consciente",
          description: "Date un abrazo y siente la calidez",
          emoji: "🤗",
          duration: "1-2 min"
        },
        {
          id: 9,
          title: "Tierra entre Manos",
          description: "Siente la textura de la tierra o arena",
          emoji: "🌱",
          duration: "3-4 min"
        }
      ]
    },
    smell: {
      title: "👃 Olfato",
      color: "#8B5CF6",
      activities: [
        {
          id: 10,
          title: "Aromas que Calman",
          description: "Identifica aromas que te hacen sentir bien",
          emoji: "🌸",
          duration: "3-4 min"
        },
        {
          id: 11,
          title: "Memorias con Olor",
          description: "Recuerda momentos a través de aromas",
          emoji: "📖",
          duration: "2-3 min"
        },
        {
          id: 12,
          title: "Exploración de Especias",
          description: "Descubre olores de diferentes especias",
          emoji: "🧂",
          duration: "4-5 min"
        }
      ]
    },
    taste: {
      title: "👅 Gusto",
      color: "#FF6B9D",
      activities: [
        {
          id: 13,
          title: "Sabores Conscientes",
          description: "Come algo pequeño prestando mucha atención",
          emoji: "🍎",
          duration: "2-3 min"
        },
        {
          id: 14,
          title: "Té de Emociones",
          description: "Toma un té sintiendo cada sorbo",
          emoji: "🍵",
          duration: "5-7 min"
        },
        {
          id: 15,
          title: "Exploración de Texturas",
          description: "Prueba alimentos con diferentes texturas",
          emoji: "🍪",
          duration: "3-4 min"
        }
      ]
    }
  };

  // Ejercicio de respiración
  const startBreathingExercise = () => {
    setBreathingActive(true);
    setBreathPhase('inhale');
    setBreathCount(0);
  };

  const stopBreathingExercise = () => {
    setBreathingActive(false);
    setBreathPhase('inhale');
  };

  useEffect(() => {
    let breathInterval;
    if (breathingActive) {
      breathInterval = setInterval(() => {
        setBreathPhase(prev => {
          if (prev === 'inhale') {
            setTimeout(() => setBreathPhase('hold'), 4000);
            return 'inhale';
          } else if (prev === 'hold') {
            setTimeout(() => setBreathPhase('exhale'), 4000);
            return 'hold';
          } else {
            setTimeout(() => {
              setBreathPhase('inhale');
              setBreathCount(prev => prev + 1);
            }, 4000);
            return 'exhale';
          }
        });
      }, 12000); // Ciclo completo: 4s inhale + 4s hold + 4s exhale = 12s
    }

    return () => clearInterval(breathInterval);
  }, [breathingActive]);

  const startActivity = (activity) => {
    setCurrentActivity(activity);
    // Simular temporizador de actividad
    setTimeout(() => {
      setCompletedActivities(prev => [...prev, activity.id]);
      setCurrentActivity(null);
    }, 5000); // Simula 5 segundos de actividad
  };

  const completeActivity = () => {
    if (currentActivity) {
      setCompletedActivities(prev => [...prev, currentActivity.id]);
      setCurrentActivity(null);
    }
  };

  const getBreathingMessage = () => {
    switch (breathPhase) {
      case 'inhale': return 'INHALA... 🌬️';
      case 'hold': return 'MANTÉN... ⏱️';
      case 'exhale': return 'EXHALA... 💨';
      default: return 'INHALA... 🌬️';
    }
  };

  return (
    <div className="sensorial-container">
      {/* Header */}
      <header className="sensorial-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button">
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Exploración Sensorial</h1>
            <div className="header-emoji">👃🌿</div>
          </div>
          <div className="header-stats">
            <div className="stat">
              <span className="stat-emoji">⭐</span>
              <span className="stat-value">{completedActivities.length}</span>
              <span className="stat-label">Actividades</span>
            </div>
          </div>
        </div>
      </header>

      <main className="sensorial-main">
        {/* Sección de Bienvenida */}
        <section className="welcome-section">
          <div className="welcome-content">
            <div className="welcome-emoji">🌈</div>
            <h2>Descubre el Mundo con tus Sentidos</h2>
            <p className="welcome-subtitle">
              Activa todos tus sentidos para explorar emociones y sensaciones. 
              Cada sentido te ayuda a conectar con el presente.
            </p>
            <div className="welcome-features">
              <div className="feature-item">
                <span className="feature-emoji">👀</span>
                <span>Observa</span>
              </div>
              <div className="feature-item">
                <span className="feature-emoji">👂</span>
                <span>Escucha</span>
              </div>
              <div className="feature-item">
                <span className="feature-emoji">✋</span>
                <span>Siente</span>
              </div>
              <div className="feature-item">
                <span className="feature-emoji">👃</span>
                <span>Huele</span>
              </div>
              <div className="feature-item">
                <span className="feature-emoji">👅</span>
                <span>Saborea</span>
              </div>
            </div>
          </div>
        </section>

        {/* Ejercicio de Respiración */}
        <section className="breathing-section">
          <div className="breathing-card">
            <div className="breathing-header">
              <h3>🌬️ Respiración Consciente</h3>
              <div className="breathing-subtitle">Calma tu mente y cuerpo</div>
            </div>
            
            {!breathingActive ? (
              <div className="breathing-start">
                <div className="breathing-instructions">
                  <div className="instruction">
                    <span className="instruction-emoji">⬆️</span>
                    <span>Inhala por 4 segundos</span>
                  </div>
                  <div className="instruction">
                    <span className="instruction-emoji">⏸️</span>
                    <span>Mantén 4 segundos</span>
                  </div>
                  <div className="instruction">
                    <span className="instruction-emoji">⬇️</span>
                    <span>Exhala por 4 segundos</span>
                  </div>
                </div>
                <button 
                  className="breathing-start-btn"
                  onClick={startBreathingExercise}
                >
                  <span className="btn-emoji">🌬️</span>
                  Comenzar Respiración
                </button>
              </div>
            ) : (
              <div className="breathing-active">
                <div className={`breathing-circle ${breathPhase}`}>
                  <div className="circle-inner">
                    <div className="breathing-message">{getBreathingMessage()}</div>
                    <div className="breath-count">Respiración #{breathCount + 1}</div>
                  </div>
                </div>
                <button 
                  className="breathing-stop-btn"
                  onClick={stopBreathingExercise}
                >
                  <span className="btn-emoji">⏹️</span>
                  Detener
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Selector de Sentidos */}
        <section className="senses-section">
          <div className="section-title">
            <h3>🎯 Elige un Sentido para Explorar</h3>
            <p>Descubre actividades para cada uno de tus sentidos</p>
          </div>

          <div className="senses-grid">
            {Object.entries(sensoryActivities).map(([senseKey, senseData]) => (
              <div
                key={senseKey}
                className={`sense-card ${activeSense === senseKey ? 'active' : ''}`}
                onClick={() => setActiveSense(activeSense === senseKey ? null : senseKey)}
                style={{ '--sense-color': senseData.color }}
              >
                <div className="sense-icon">{senseData.title.split(' ')[0]}</div>
                <div className="sense-name">{senseData.title}</div>
                <div className="sense-activity-count">
                  {senseData.activities.length} actividades
                </div>
                <div className="sense-glow"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Actividades del Sentido Seleccionado */}
        {activeSense && (
          <section className="activities-section">
            <div className="activities-header">
              <h3 style={{ color: sensoryActivities[activeSense].color }}>
                {sensoryActivities[activeSense].title} - Actividades
              </h3>
              <div className="activities-subtitle">
                Elige una actividad para comenzar tu exploración sensorial
              </div>
            </div>

            <div className="activities-grid">
              {sensoryActivities[activeSense].activities.map(activity => (
                <div
                  key={activity.id}
                  className={`activity-card ${completedActivities.includes(activity.id) ? 'completed' : ''} ${currentActivity?.id === activity.id ? 'active' : ''}`}
                  onClick={() => !currentActivity && startActivity(activity)}
                >
                  <div className="activity-header">
                    <div className="activity-emoji">{activity.emoji}</div>
                    {completedActivities.includes(activity.id) && (
                      <div className="completed-badge">✅</div>
                    )}
                  </div>
                  
                  <div className="activity-content">
                    <h4 className="activity-title">{activity.title}</h4>
                    <p className="activity-description">{activity.description}</p>
                    <div className="activity-meta">
                      <span className="activity-duration">⏱️ {activity.duration}</span>
                    </div>
                  </div>

                  {currentActivity?.id === activity.id && (
                    <div className="activity-progress">
                      <div className="progress-bar">
                        <div className="progress-fill"></div>
                      </div>
                      <button 
                        className="complete-now-btn"
                        onClick={completeActivity}
                      >
                        Completar Ahora
                      </button>
                    </div>
                  )}

                  <div className="activity-hover"></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Actividad en Curso */}
        {currentActivity && (
          <div className="current-activity-overlay">
            <div className="current-activity-card">
              <div className="activity-emoji-large">{currentActivity.emoji}</div>
              <h3>{currentActivity.title}</h3>
              <p className="activity-instruction">{currentActivity.description}</p>
              
              <div className="activity-timer">
                <div className="timer-circle">
                  <div className="timer-progress"></div>
                  <div className="timer-text">Explorando...</div>
                </div>
              </div>

              <div className="sensory-tips">
                <h4>💡 Tips para esta actividad:</h4>
                <ul>
                  <li>Cierra los ojos para concentrarte mejor</li>
                  <li>Respira profundamente antes de comenzar</li>
                  <li>Presta atención a los pequeños detalles</li>
                </ul>
              </div>

              <button 
                className="complete-activity-btn"
                onClick={completeActivity}
              >
                <span className="btn-emoji">✅</span>
                Completar Actividad
              </button>
            </div>
          </div>
        )}

        {/* Beneficios de la Exploración Sensorial */}
        <section className="benefits-section">
          <div className="benefits-card">
            <h3>🌟 Beneficios de la Exploración Sensorial</h3>
            <div className="benefits-grid">
              <div className="benefit-item">
                <div className="benefit-emoji">😌</div>
                <div className="benefit-content">
                  <h4>Reduce el Estrés</h4>
                  <p>Te ayuda a calmarte y estar presente</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-emoji">🧠</div>
                <div className="benefit-content">
                  <h4>Mejora la Concentración</h4>
                  <p>Entrena tu mente para enfocarse</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-emoji">❤️</div>
                <div className="benefit-content">
                  <h4>Conecta con Emociones</h4>
                  <p>Reconoce cómo te sientes a través de los sentidos</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-emoji">🌍</div>
                <div className="benefit-content">
                  <h4>Aprecia el Mundo</h4>
                  <p>Descubre belleza en cosas simples</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Diario Sensorial */}
        <section className="journal-section">
          <div className="journal-card">
            <div className="journal-header">
              <h3>📖 Mi Diario Sensorial</h3>
              <p>Reflexiona sobre tus experiencias sensoriales</p>
            </div>
            <div className="journal-prompt">
              <div className="prompt-emoji">💭</div>
              <div className="prompt-content">
                <h4>¿Qué descubriste hoy con tus sentidos?</h4>
                <p>Escribe sobre algo nuevo que hayas notado</p>
              </div>
            </div>
            <textarea 
              className="journal-textarea"
              placeholder="Hoy descubrí que..."
              rows="4"
            ></textarea>
            <button className="journal-save-btn">
              <span className="btn-emoji">💾</span>
              Guardar Reflexión
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="sensorial-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🌿 Exploración Sensorial</div>
            <p>Conectando con el mundo a través de los sentidos</p>
          </div>
          <div className="footer-info">
            <span className="footer-emoji">✨</span>
            <span>Cada sentido es una ventana al presente</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Sensorial;