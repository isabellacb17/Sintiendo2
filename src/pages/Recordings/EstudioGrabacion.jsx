import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EstudioGrabacion.css';

const EstudioGrabacion = () => {
  const [grabando, setGrabando] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [grabaciones, setGrabaciones] = useState([]);
  const [tiempoGrabacion, setTiempoGrabacion] = useState(0);
  const [emocionSeleccionada, setEmocionSeleccionada] = useState('');
  const [mostrarReproductor, setMostrarReproductor] = useState(false);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const audioStreamRef = useRef(null);
  const intervaloRef = useRef(null);
  const audioRef = useRef(null);

  const emociones = [
    { nombre: 'Felicidad', emoji: '😊', color: '#FFD93D' },
    { nombre: 'Tristeza', emoji: '😢', color: '#4FACFE' },
    { nombre: 'Enfado', emoji: '😠', color: '#FF6B6B' },
    { nombre: 'Miedo', emoji: '😨', color: '#A166AB' },
    { nombre: 'Sorpresa', emoji: '😲', color: '#FD6E6A' },
    { nombre: 'Amor', emoji: '😍', color: '#FF6B9D' },
    { nombre: 'Calma', emoji: '😌', color: '#6BCF7F' },
    { nombre: 'Emoción', emoji: '🤩', color: '#FF8E53' }
  ];

  // Cargar grabaciones del localStorage
  useEffect(() => {
    const grabacionesGuardadas = localStorage.getItem('grabacionesMagicas');
    if (grabacionesGuardadas) {
      setGrabaciones(JSON.parse(grabacionesGuardadas));
    }
  }, []);

  // Guardar grabaciones en localStorage
  useEffect(() => {
    localStorage.setItem('grabacionesMagicas', JSON.stringify(grabaciones));
  }, [grabaciones]);

  const iniciarGrabacion = async () => {
    try {
      if (!emocionSeleccionada) {
        alert('¡Primero elige una emoción mágica! 🎭');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });
      audioStreamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        
        // Guardar la grabación
        const nuevaGrabacion = {
          id: Date.now(),
          url: url,
          duracion: tiempoGrabacion,
          emocion: emocionSeleccionada,
          fecha: new Date().toISOString(),
          fechaLegible: new Date().toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })
        };

        setGrabaciones(prev => [nuevaGrabacion, ...prev]);
        setMostrarReproductor(true);
      };

      mediaRecorder.start();
      setGrabando(true);
      setTiempoGrabacion(0);

      // Iniciar contador de tiempo
      intervaloRef.current = setInterval(() => {
        setTiempoGrabacion(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Error al acceder al micrófono:', error);
      alert('¡No pudimos acceder a tu micrófono mágico! 🎤✨\nAsegúrate de permitir el acceso al micrófono.');
    }
  };

  const detenerGrabacion = () => {
    if (mediaRecorderRef.current && grabando) {
      mediaRecorderRef.current.stop();
      setGrabando(false);
      
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }

      // Detener el stream
      if (audioStreamRef.current) {
        audioStreamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  const formatearTiempo = (segundos) => {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const eliminarGrabacion = (id) => {
    if (window.confirm('¿Estás seguro de que quieres borrar esta grabación mágica? 🎵')) {
      // Liberar URL del objeto blob
      const grabacion = grabaciones.find(g => g.id === id);
      if (grabacion && grabacion.url) {
        URL.revokeObjectURL(grabacion.url);
      }
      
      setGrabaciones(prev => prev.filter(grabacion => grabacion.id !== id));
    }
  };

  const reproducirGrabacion = (url) => {
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.play().catch(error => {
        console.error('Error al reproducir audio:', error);
      });
    }
  };

  const pausarGrabacion = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const detenerReproduccion = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const obtenerEmocion = (nombreEmocion) => {
    return emociones.find(emocion => emocion.nombre === nombreEmocion) || emociones[0];
  };

  return (
    <div className="estudio-grabacion-container">
      {/* Header */}
      <header className="estudio-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button"> {/* CAMBIADO: de "/" a "/index-nino" */}
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Estudio de Grabación Mágica</h1>
            <div className="header-emoji">🎤✨</div>
          </div>
          <div className="header-actions">
            <div className="contador-tiempo">
              ⏱️ {formatearTiempo(tiempoGrabacion)}
            </div>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="estudio-main">
        <div className="estudio-layout">
          {/* Panel de Control */}
          <aside className="panel-control">
            <section className="control-section">
              <h3>🎭 Elige tu Emoción</h3>
              <div className="emociones-grid">
                {emociones.map((emocion, index) => (
                  <button
                    key={index}
                    className={`emocion-btn ${emocionSeleccionada === emocion.nombre ? 'selected' : ''}`}
                    style={{ 
                      borderColor: emocion.color,
                      background: emocionSeleccionada === emocion.nombre ? `${emocion.color}20` : 'white'
                    }}
                    onClick={() => setEmocionSeleccionada(emocion.nombre)}
                  >
                    <span className="emocion-emoji">{emocion.emoji}</span>
                    <span className="emocion-nombre">{emocion.nombre}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="control-section">
              <h3>🎛️ Controles Mágicos</h3>
              <div className="controles-grid">
                {!grabando ? (
                  <button 
                    className="control-btn grabar"
                    onClick={iniciarGrabacion}
                    disabled={!emocionSeleccionada}
                  >
                    <span className="control-emoji">🔴</span>
                    Comenzar Grabación
                  </button>
                ) : (
                  <button 
                    className="control-btn detener"
                    onClick={detenerGrabacion}
                  >
                    <span className="control-emoji">⏹️</span>
                    Detener Grabación
                  </button>
                )}
                
                <button 
                  className="control-btn reproducir"
                  onClick={() => audioUrl && reproducirGrabacion(audioUrl)}
                  disabled={!audioUrl}
                >
                  <span className="control-emoji">▶️</span>
                  Reproducir Última
                </button>

                <button 
                  className="control-btn pausar"
                  onClick={pausarGrabacion}
                  disabled={!audioUrl}
                >
                  <span className="control-emoji">⏸️</span>
                  Pausar
                </button>

                <button 
                  className="control-btn detener-reproduccion"
                  onClick={detenerReproduccion}
                  disabled={!audioUrl}
                >
                  <span className="control-emoji">⏹️</span>
                  Detener
                </button>
              </div>
            </section>

            <section className="control-section">
              <h3>💫 Indicadores Mágicos</h3>
              <div className="indicadores-grid">
                <div className="indicador">
                  <div className={`indicador-luz ${grabando ? 'grabando' : 'inactivo'}`}></div>
                  <span>{grabando ? 'Grabando...' : 'Listo'}</span>
                </div>
                <div className="indicador">
                  <div className="indicador-microfono">🎤</div>
                  <span>Micrófono {grabando ? 'Activo' : 'Inactivo'}</span>
                </div>
                <div className="indicador">
                  <div className="indicador-emocion">
                    {emocionSeleccionada ? 
                      emociones.find(e => e.nombre === emocionSeleccionada)?.emoji : '🎭'
                    }
                  </div>
                  <span>{emocionSeleccionada || 'Elige emoción'}</span>
                </div>
              </div>
            </section>

            <section className="control-section">
              <h3>📊 Estadísticas Mágicas</h3>
              <div className="estadisticas-grid">
                <div className="estadistica">
                  <span className="estadistica-numero">{grabaciones.length}</span>
                  <span className="estadistica-texto">Grabaciones</span>
                </div>
                <div className="estadistica">
                  <span className="estadistica-numero">
                    {Math.floor(grabaciones.reduce((total, g) => total + g.duracion, 0) / 60)}
                  </span>
                  <span className="estadistica-texto">Minutos Totales</span>
                </div>
                <div className="estadistica">
                  <span className="estadistica-numero">
                    {new Set(grabaciones.map(g => g.emocion)).size}
                  </span>
                  <span className="estadistica-texto">Emociones</span>
                </div>
              </div>
            </section>
          </aside>

          {/* Área Principal */}
          <section className="area-principal">
            {/* Visualizador de Audio */}
            <div className="visualizador-audio">
              <div className="visualizador-container">
                <div className="ondas-sonido">
                  {Array.from({ length: 20 }).map((_, index) => (
                    <div 
                      key={index}
                      className="onda"
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animationPlayState: grabando ? 'running' : 'paused',
                        height: grabando ? `${20 + Math.random() * 30}px` : '20px'
                      }}
                    ></div>
                  ))}
                </div>
                <div className="mensaje-grabacion">
                  {grabando ? (
                    <>
                      <div className="grabando-emoji">🎙️</div>
                      <h3>¡Grabando tu voz mágica!</h3>
                      <p>Habla sobre cómo te sientes con {emocionSeleccionada.toLowerCase()}...</p>
                      <div className="tiempo-actual">{formatearTiempo(tiempoGrabacion)}</div>
                    </>
                  ) : (
                    <>
                      <div className="listo-emoji">🎤</div>
                      <h3>Estudio de Grabación Mágica</h3>
                      <p>Selecciona una emoción y presiona el botón rojo para comenzar</p>
                      {!emocionSeleccionada && (
                        <div className="alerta-emocion">
                          ⚡ ¡Primero elige tu emoción mágica!
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Botón grande de grabación en el centro */}
                <div className="boton-grabacion-central">
                  {!grabando ? (
                    <button 
                      className="boton-grabacion-iniciar"
                      onClick={iniciarGrabacion}
                      disabled={!emocionSeleccionada}
                      title={!emocionSeleccionada ? 'Elige una emoción primero' : 'Comenzar grabación'}
                    >
                      <span className="boton-emoji">🔴</span>
                      <span className="boton-texto">Iniciar Grabación</span>
                    </button>
                  ) : (
                    <button 
                      className="boton-grabacion-detener"
                      onClick={detenerGrabacion}
                    >
                      <span className="boton-emoji">⏹️</span>
                      <span className="boton-texto">Detener Grabación</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Reproductor de Audio */}
            {mostrarReproductor && audioUrl && (
              <div className="reproductor-audio">
                <h3>🎵 Tu Última Grabación Mágica</h3>
                <div className="controles-reproductor">
                  <button 
                    className="btn-reproducir"
                    onClick={() => reproducirGrabacion(audioUrl)}
                  >
                    ▶️ Reproducir
                  </button>
                  <button 
                    className="btn-pausar"
                    onClick={pausarGrabacion}
                  >
                    ⏸️ Pausar
                  </button>
                  <button 
                    className="btn-detener"
                    onClick={detenerReproduccion}
                  >
                    ⏹️ Detener
                  </button>
                  <div className="info-grabacion">
                    <span>Duración: {formatearTiempo(tiempoGrabacion)}</span>
                    <span>Emoción: {emocionSeleccionada}</span>
                  </div>
                </div>
                <audio 
                  ref={audioRef} 
                  controls 
                  className="audio-element"
                  onEnded={() => console.log('Audio terminado')}
                />
              </div>
            )}

            {/* Lista de Grabaciones */}
            <div className="grabaciones-container">
              <h3>📁 Tus Grabaciones Mágicas</h3>
              
              {grabaciones.length === 0 ? (
                <div className="grabaciones-vacio">
                  <div className="vacio-emoji">🎵</div>
                  <h4>¡Aún no hay grabaciones mágicas!</h4>
                  <p>Selecciona una emoción y presiona el botón rojo para crear tu primera grabación</p>
                </div>
              ) : (
                <div className="grabaciones-grid">
                  {grabaciones.map((grabacion) => {
                    const emocionData = obtenerEmocion(grabacion.emocion);
                    return (
                      <div 
                        key={grabacion.id} 
                        className="grabacion-card"
                        style={{ borderLeft: `4px solid ${emocionData.color}` }}
                      >
                        <div className="grabacion-header">
                          <div className="grabacion-emocion">
                            <span className="emocion-icono">{emocionData.emoji}</span>
                            <span className="emocion-nombre">{grabacion.emocion}</span>
                          </div>
                          <button 
                            className="btn-eliminar"
                            onClick={() => eliminarGrabacion(grabacion.id)}
                            title="Eliminar grabación"
                          >
                            🗑️
                          </button>
                        </div>
                        
                        <div className="grabacion-info">
                          <div className="grabacion-duracion">
                            ⏱️ {formatearTiempo(grabacion.duracion)}
                          </div>
                          <div className="grabacion-fecha">
                            📅 {grabacion.fechaLegible}
                          </div>
                        </div>
                        
                        <div className="grabacion-controles">
                          <button 
                            className="btn-reproducir-pequeno"
                            onClick={() => reproducirGrabacion(grabacion.url)}
                          >
                            ▶️ Reproducir
                          </button>
                          <a 
                            href={grabacion.url} 
                            download={`grabacion-magica-${grabacion.id}.webm`}
                            className="btn-descargar"
                          >
                            💾 Descargar
                          </a>
                        </div>

                        <div className="grabacion-audio">
                          <audio 
                            controls 
                            src={grabacion.url}
                            style={{ width: '100%', marginTop: '0.5rem' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Audio Element Hidden */}
      <audio ref={audioRef} style={{ display: 'none' }} />

      {/* Footer */}
      <footer className="estudio-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🎤 Estudio de Grabación Mágica</div>
            <p>Donde tu voz se convierte en magia auditiva</p>
          </div>
          <div className="footer-tips">
            <span className="tip-emoji">💫</span>
            <span>Consejo: Habla claro y desde el corazón para las mejores grabaciones</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EstudioGrabacion;