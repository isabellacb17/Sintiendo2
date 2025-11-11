import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Canta.css';

const Canta = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [currentEmotion, setCurrentEmotion] = useState('');
  const [savedRecordings, setSavedRecordings] = useState([]);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recordingTimerRef = useRef(null);
  const recordedAudioRef = useRef(null);

  const emotions = [
    { name: "Feliz 😊", color: "#FFD93D", emoji: "😊" },
    { name: "Triste 😢", color: "#4FACFE", emoji: "😢" },
    { name: "Enojado 😠", color: "#FF6B6B", emoji: "😠" },
    { name: "Emocionado 🤩", color: "#FF9F1C", emoji: "🤩" },
    { name: "Asustado 😨", color: "#A78BFA", emoji: "😨" },
    { name: "Sorprendido 😲", color: "#6BCF7F", emoji: "😲" },
    { name: "Cansado 😴", color: "#8B5CF6", emoji: "😴" },
    { name: "Agradecido 🙏", color: "#4ECDC4", emoji: "🙏" }
  ];

  // Cargar grabaciones guardadas
  useEffect(() => {
    const saved = localStorage.getItem('emocionesGrabadas');
    if (saved) {
      setSavedRecordings(JSON.parse(saved));
    }
  }, []);

  // Guardar grabaciones
  useEffect(() => {
    localStorage.setItem('emocionesGrabadas', JSON.stringify(savedRecordings));
  }, [savedRecordings]);

  const startRecording = async () => {
    if (!currentEmotion) {
      alert('¡Primero elige cómo te sientes! 😊');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });
      
      const options = { mimeType: 'audio/webm;codecs=opus' };
      mediaRecorderRef.current = new MediaRecorder(stream, options);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { 
          type: 'audio/webm;codecs=opus' 
        });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);
        
        recordedAudioRef.current = new Audio(audioUrl);
        recordedAudioRef.current.onended = () => setIsPlaying(false);
      };

      mediaRecorderRef.current.start(1000);
      setIsRecording(true);
      setRecordingTime(0);
      
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Error al acceder al micrófono:', error);
      alert('No se pudo acceder al micrófono. Por favor, permite el acceso.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    }
  };

  const playRecordedAudio = () => {
    if (recordedAudioRef.current) {
      recordedAudioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(error => {
          console.error('Error al reproducir:', error);
          alert('Error al reproducir la grabación.');
        });
    }
  };

  const saveRecording = () => {
    if (recordedAudio && currentEmotion) {
      const newRecording = {
        id: Date.now(),
        audioUrl: recordedAudio,
        emotion: currentEmotion,
        date: new Date().toLocaleDateString('es-ES'),
        time: new Date().toLocaleTimeString('es-ES', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        timestamp: new Date().toISOString()
      };
      
      setSavedRecordings(prev => [newRecording, ...prev]);
      setRecordedAudio(null);
      setCurrentEmotion('');
      
      alert('¡Tu emoción se ha guardado! 🌟');
    }
  };

  const playSavedRecording = (recording) => {
    if (recordedAudioRef.current) {
      recordedAudioRef.current.pause();
    }
    
    const audio = new Audio(recording.audioUrl);
    audio.play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(error => {
        console.error('Error al reproducir:', error);
      });
      
    audio.onended = () => setIsPlaying(false);
  };

  const deleteRecording = (id) => {
    if (window.confirm('¿Estás seguro de que quieres borrar esta grabación?')) {
      setSavedRecordings(prev => prev.filter(rec => rec.id !== id));
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getEmotionData = (emotionName) => {
    return emotions.find(e => e.name === emotionName) || emotions[0];
  };

  useEffect(() => {
    return () => {
      if (recordedAudio) {
        URL.revokeObjectURL(recordedAudio);
      }
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    };
  }, [recordedAudio]);

  return (
    <div className="canta-container">
      {/* Header */}
      <header className="canta-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button">
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Expresa tus Sentimientos</h1>
            <div className="header-emoji">🎤❤️</div>
          </div>
          <div className="header-stats">
            <div className="stat">
              💾 {savedRecordings.length} Guardadas
            </div>
          </div>
        </div>
      </header>

      <main className="canta-main">
        {/* Sección de Bienvenida */}
        <section className="welcome-section">
          <div className="welcome-content">
            <div className="welcome-emoji">🎙️</div>
            <h2>Cuéntame cómo te sientes</h2>
            <p className="welcome-subtitle">
              Graba un audio describiendo tus emociones. ¡Tu voz es importante!
            </p>
          </div>
        </section>

        {/* Selección de Emoción */}
        <section className="emotion-section">
          <div className="section-title">
            <h3>¿Cómo te sientes hoy?</h3>
            <div className="title-decoration">😊</div>
          </div>

          <div className="emotions-grid">
            {emotions.map(emotion => (
              <button
                key={emotion.name}
                className={`emotion-btn ${currentEmotion === emotion.name ? 'active' : ''}`}
                onClick={() => setCurrentEmotion(emotion.name)}
                style={{ 
                  borderColor: emotion.color,
                  background: currentEmotion === emotion.name ? `${emotion.color}20` : 'white'
                }}
              >
                <span className="emotion-emoji">{emotion.emoji}</span>
                <span className="emotion-name">{emotion.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Grabación */}
        <section className="recording-section">
          <div className="recording-card">
            <div className="recording-header">
              <h3>🎙️ Graba tu Mensaje</h3>
              {currentEmotion && (
                <div 
                  className="current-emotion-badge"
                  style={{ background: getEmotionData(currentEmotion).color }}
                >
                  {currentEmotion}
                </div>
              )}
            </div>

            <div className="recording-visual">
              <div className={`sound-wave ${isRecording ? 'recording' : ''}`}>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
              </div>
              
              <div className="recording-status">
                {isRecording ? (
                  <div>
                    <div>🔴 Grabando... {formatTime(recordingTime)}</div>
                    <div className="recording-tip">Habla claro y con calma</div>
                  </div>
                ) : recordedAudio ? (
                  '✅ Grabación lista'
                ) : currentEmotion ? (
                  'Listo para grabar 🎤'
                ) : (
                  'Elige una emoción para comenzar'
                )}
              </div>
            </div>

            <div className="recording-controls">
              {!isRecording && !recordedAudio ? (
                <button 
                  className="record-btn start"
                  onClick={startRecording}
                  disabled={!currentEmotion}
                >
                  🎤 Comenzar Grabación
                </button>
              ) : isRecording ? (
                <button 
                  className="record-btn stop"
                  onClick={stopRecording}
                >
                  ⏹️ Detener Grabación
                </button>
              ) : (
                <div className="playback-controls">
                  <button 
                    className="playback-btn play"
                    onClick={playRecordedAudio}
                    disabled={isPlaying}
                  >
                    {isPlaying ? '🔊 Reproduciendo...' : '▶️ Escuchar'}
                  </button>
                  <button 
                    className="playback-btn save"
                    onClick={saveRecording}
                  >
                    💾 Guardar Emoción
                  </button>
                  <button 
                    className="playback-btn retry"
                    onClick={() => {
                      setRecordedAudio(null);
                      setRecordingTime(0);
                    }}
                  >
                    🔄 Intentar de nuevo
                  </button>
                </div>
              )}
            </div>

            {recordedAudio && (
              <div className="recording-info">
                <p>Duración: {formatTime(recordingTime)}</p>
                <small>Puedes escuchar tu grabación antes de guardarla</small>
              </div>
            )}
          </div>
        </section>

        {/* Grabaciones Guardadas */}
        {savedRecordings.length > 0 && (
          <section className="saved-recordings">
            <div className="section-title">
              <h3>Tus Emociones Guardadas</h3>
              <div className="title-decoration">💾</div>
            </div>

            <div className="recordings-grid">
              {savedRecordings.slice(0, 6).map(recording => {
                const emotionData = getEmotionData(recording.emotion);
                return (
                  <div key={recording.id} className="recording-item">
                    <div 
                      className="recording-emoji"
                      style={{ color: emotionData.color }}
                    >
                      {emotionData.emoji}
                    </div>
                    
                    <div className="recording-info">
                      <div className="recording-emotion">{recording.emotion.split(' ')[0]}</div>
                      <div className="recording-date">
                        {recording.date} a las {recording.time}
                      </div>
                    </div>

                    <div className="recording-actions">
                      <button 
                        className="action-btn play"
                        onClick={() => playSavedRecording(recording)}
                        title="Escuchar"
                      >
                        ▶️
                      </button>
                      <button 
                        className="action-btn delete"
                        onClick={() => deleteRecording(recording.id)}
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {savedRecordings.length > 6 && (
              <div className="more-recordings">
                +{savedRecordings.length - 6} emociones más...
              </div>
            )}
          </section>
        )}

        {/* Consejos */}
        <section className="tips-section">
          <div className="tips-card">
            <div className="tips-header">
              <h3>💡 Tips para Grabar</h3>
            </div>
            <div className="tips-content">
              <div className="tip-item">
                <span className="tip-emoji">🎤</span>
                <p><strong>Habla claro y despacio</strong></p>
              </div>
              <div className="tip-item">
                <span className="tip-emoji">🔇</span>
                <p><strong>Busca un lugar tranquilo</strong></p>
              </div>
              <div className="tip-item">
                <span className="tip-emoji">📱</span>
                <p><strong>Acerca el micrófono</strong> a tu boca</p>
              </div>
              <div className="tip-item">
                <span className="tip-emoji">❤️</span>
                <p><strong>Sé honesto</strong> con tus sentimientos</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="canta-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🎤 Mi Diario de Voz</div>
            <p>Guardando emociones, un audio a la vez</p>
          </div>
          <div className="footer-info">
            <span className="footer-emoji">✨</span>
            <span>Tu voz cuenta tu historia</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Canta;