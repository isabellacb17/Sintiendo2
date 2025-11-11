import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ArteEmociones.css';

const ArteEmociones = () => {
  const [color, setColor] = useState('#FF6B6B');
  const [brushSize, setBrushSize] = useState(5);
  const [isDrawing, setIsDrawing] = useState(false);
  const [savedDrawings, setSavedDrawings] = useState([]);
  const [currentEmotion, setCurrentEmotion] = useState('');
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [drawingName, setDrawingName] = useState('');
  const [lastPoint, setLastPoint] = useState({ x: 0, y: 0 });

  const canvasRef = useRef(null);
  const contextRef = useRef(null);

  const emotions = [
    { name: 'Felicidad 😊', value: '#FFD93D', emoji: '😊' },
    { name: 'Tristeza 😢', value: '#4FACFE', emoji: '😢' },
    { name: 'Enojo 😠', value: '#FF6B6B', emoji: '😠' },
    { name: 'Miedo 😨', value: '#A78BFA', emoji: '😨' },
    { name: 'Sorpresa 😲', value: '#6BCF7F', emoji: '😲' },
    { name: 'Amor 😍', value: '#FF6B9D', emoji: '😍' },
    { name: 'Calma 😌', value: '#4ECDC4', emoji: '😌' },
    { name: 'Emoción 🤩', value: '#FF9F1C', emoji: '🤩' }
  ];

  const colors = [
    { name: 'Rojo', value: '#FF6B6B', emoji: '🔴' },
    { name: 'Naranja', value: '#FF9F1C', emoji: '🟠' },
    { name: 'Amarillo', value: '#FFD93D', emoji: '🟡' },
    { name: 'Verde', value: '#6BCF7F', emoji: '🟢' },
    { name: 'Azul', value: '#4FACFE', emoji: '🔵' },
    { name: 'Morado', value: '#8B5CF6', emoji: '🟣' },
    { name: 'Rosa', value: '#FF6B9D', emoji: '💖' },
    { name: 'Marrón', value: '#A166AB', emoji: '🟤' },
    { name: 'Negro', value: '#2D3748', emoji: '⚫' },
    { name: 'Blanco', value: '#FFFFFF', emoji: '⚪' }
  ];

  const brushSizes = [
    { size: 2, label: 'Fino' },
    { size: 5, label: 'Mediano' },
    { size: 10, label: 'Grueso' },
    { size: 20, label: 'Muy grueso' }
  ];

  // Inicializar canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    
    // Configurar tamaño del canvas
    const container = canvas.parentElement;
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    // Configurar para alta resolución
    const scale = window.devicePixelRatio || 1;
    canvas.width = width * scale;
    canvas.height = height * scale;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    
    // Escalar el contexto
    context.scale(scale, scale);
    
    // Configurar propiedades de dibujo
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = color;
    context.lineWidth = brushSize;
    
    // Siempre iniciar con fondo blanco
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, width, height);
    
    contextRef.current = context;

    // Cargar dibujos guardados
    const saved = localStorage.getItem('arteEmocionesGuardados');
    if (saved) {
      setSavedDrawings(JSON.parse(saved));
    }
  }, []);

  // Actualizar propiedades del contexto cuando cambian
  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = brushSize;
    }
  }, [color, brushSize]);

  // Función corregida para obtener coordenadas
  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    
    if (e.touches) {
      // Para dispositivos táctiles
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      // Para mouse
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  // Función de inicio de dibujo - CORREGIDA
  const startDrawing = (e) => {
    e.preventDefault();
    const coords = getCoordinates(e);
    
    contextRef.current.beginPath();
    contextRef.current.moveTo(coords.x, coords.y);
    setLastPoint(coords);
    setIsDrawing(true);
  };

  // Función de dibujo - COMPLETAMENTE REESCRITA
  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing) return;

    const coords = getCoordinates(e);
    const context = contextRef.current;

    // Dibujar línea suave
    context.beginPath();
    context.moveTo(lastPoint.x, lastPoint.y);
    context.lineTo(coords.x, coords.y);
    context.stroke();

    setLastPoint(coords);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    contextRef.current.closePath();
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (context && canvas) {
      // Siempre limpiar con fondo blanco
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, canvas.width, canvas.height);
      setBackgroundColor('#FFFFFF');
    }
  };

  const saveDrawing = () => {
    if (!drawingName.trim() || !currentEmotion) {
      alert('¡Elige una emoción y ponle nombre a tu dibujo! 🎨');
      return;
    }

    const canvas = canvasRef.current;
    const dataURL = canvas.toDataURL('image/png');
    
    const newDrawing = {
      id: Date.now(),
      name: drawingName,
      emotion: currentEmotion,
      dataURL: dataURL,
      date: new Date().toLocaleDateString('es-ES'),
      time: new Date().toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      backgroundColor: backgroundColor
    };

    const updatedDrawings = [newDrawing, ...savedDrawings];
    setSavedDrawings(updatedDrawings);
    localStorage.setItem('arteEmocionesGuardados', JSON.stringify(updatedDrawings));
    
    setShowSaveModal(false);
    setDrawingName('');
    alert('¡Tu dibujo emocional se ha guardado! 🌟');
  };

  const loadDrawing = (drawing) => {
    const img = new Image();
    img.onload = () => {
      const context = contextRef.current;
      const canvas = canvasRef.current;
      if (context && canvas) {
        // Limpiar canvas
        context.fillStyle = '#FFFFFF';
        context.fillRect(0, 0, canvas.width, canvas.height);
        
        // Dibujar la imagen guardada
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
        setBackgroundColor('#FFFFFF');
        setCurrentEmotion(drawing.emotion);
      }
    };
    img.src = drawing.dataURL;
  };

  const deleteDrawing = (id) => {
    if (window.confirm('¿Estás seguro de que quieres borrar este dibujo?')) {
      const updatedDrawings = savedDrawings.filter(drawing => drawing.id !== id);
      setSavedDrawings(updatedDrawings);
      localStorage.setItem('arteEmocionesGuardados', JSON.stringify(updatedDrawings));
    }
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `mi-emocion-${new Date().getTime()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const getEmotionData = (emotionName) => {
    return emotions.find(e => e.name === emotionName) || emotions[0];
  };

  return (
    <div className="arte-emociones-container">
      <header className="arte-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button">
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Arte con Emociones</h1>
            <div className="header-emoji">🎨❤️</div>
          </div>
          <div className="header-stats">
            <div className="stat">
              🖼️ {savedDrawings.length} Guardados
            </div>
          </div>
        </div>
      </header>

      <main className="arte-main">
        <div className="drawing-area">
          {/* Panel de Emociones */}
          <div className="emotions-panel">
            <div className="tool-section">
              <h4>😊</h4>
              <div className="emotions-grid">
                {emotions.map((emotion, index) => (
                  <button
                    key={index}
                    className={`emotion-btn ${currentEmotion === emotion.name ? 'active' : ''}`}
                    onClick={() => setCurrentEmotion(emotion.name)}
                    style={{ 
                      borderColor: emotion.value,
                      background: currentEmotion === emotion.name ? `${emotion.value}20` : 'white'
                    }}
                  >
                    <span className="emotion-emoji">{emotion.emoji}</span>
                    <span className="emotion-name">{emotion.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Colores del Pincel */}
            <div className="tool-section">
              <h4>🖌️ Color del Pincel</h4>
              <div className="colors-grid">
                {colors.map((colorObj, index) => (
                  <button
                    key={index}
                    className={`color-btn ${color === colorObj.value ? 'active' : ''}`}
                    style={{ 
                      background: colorObj.value,
                      border: colorObj.value === '#FFFFFF' ? '2px solid #ccc' : 'none'
                    }}
                    onClick={() => setColor(colorObj.value)}
                    title={colorObj.name}
                  >
                    {color === colorObj.value && <span className="color-check">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="tool-section">
              <h4>📏 Tamaño del Pincel</h4>
              <div className="brush-sizes">
                {brushSizes.map((sizeObj, index) => (
                  <button
                    key={index}
                    className={`size-btn ${brushSize === sizeObj.size ? 'active' : ''}`}
                    onClick={() => setBrushSize(sizeObj.size)}
                  >
                    <div 
                      className="brush-preview"
                      style={{ 
                        width: sizeObj.size * 2,
                        height: sizeObj.size * 2,
                        background: color 
                      }}
                    ></div>
                    {sizeObj.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tool-section">
              <h4>⚡ Acciones Rápidas</h4>
              <div className="action-buttons">
                <button className="action-btn clear" onClick={clearCanvas}>
                  <span className="action-icon">🧹</span>
                  <span className="action-text">Limpiar Todo</span>
                </button>
                <button 
                  className="action-btn save" 
                  onClick={() => setShowSaveModal(true)}
                  disabled={!currentEmotion}
                >
                  <span className="action-icon">💾</span>
                  <span className="action-text">Guardar</span>
                </button>
                <button className="action-btn download" onClick={downloadDrawing}>
                  <span className="action-icon">📥</span>
                  <span className="action-text">Descargar</span>
                </button>
              </div>
            </div>
          </div>

          {/* Área de Dibujo */}
          <div className="canvas-container">
            <canvas
              ref={canvasRef}
              className="drawing-canvas"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              onContextMenu={(e) => e.preventDefault()}
            />
            <div className="canvas-overlay">
              <div className="current-info">
                {currentEmotion ? (
                  <div 
                    className="current-emotion-badge"
                    style={{ background: getEmotionData(currentEmotion).value }}
                  >
                    {getEmotionData(currentEmotion).emoji} {currentEmotion.split(' ')[0]}
                  </div>
                ) : (
                  <div className="select-emotion-prompt">
                    🎨 ¡Elige una emoción para comenzar!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dibujos Guardados */}
        {savedDrawings.length > 0 && (
          <section className="saved-drawings">
            <div className="section-title">
              <h3>Tus Emociones en Arte</h3>
              <div className="title-decoration">🖼️</div>
            </div>

            <div className="drawings-grid">
              {savedDrawings.slice(0, 6).map(drawing => {
                const emotionData = getEmotionData(drawing.emotion);
                return (
                  <div key={drawing.id} className="drawing-item">
                    <div className="drawing-preview">
                      <img src={drawing.dataURL} alt={drawing.name} />
                      <div className="drawing-overlay">
                        <button 
                          className="overlay-btn load"
                          onClick={() => loadDrawing(drawing)}
                          title="Cargar dibujo"
                        >
                          📂
                        </button>
                        <button 
                          className="overlay-btn delete"
                          onClick={() => deleteDrawing(drawing.id)}
                          title="Eliminar dibujo"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    <div className="drawing-info">
                      <div className="drawing-name">{drawing.name}</div>
                      <div 
                        className="drawing-emotion"
                        style={{ color: emotionData.value }}
                      >
                        {emotionData.emoji} {drawing.emotion.split(' ')[0]}
                      </div>
                      <div className="drawing-date">{drawing.date} {drawing.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Modal para guardar */}
      {showSaveModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>💾 Guardar Emoción</h3>
              <button className="close-modal" onClick={() => setShowSaveModal(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <p>Guarda tu expresión emocional</p>
              <input
                type="text"
                value={drawingName}
                onChange={(e) => setDrawingName(e.target.value)}
                placeholder="Ej: Mi felicidad de hoy 🌟"
                className="name-input"
                maxLength={30}
              />
              <div className="modal-actions">
                <button className="modal-btn cancel" onClick={() => setShowSaveModal(false)}>
                  Cancelar
                </button>
                <button 
                  className="modal-btn save" 
                  onClick={saveDrawing}
                  disabled={!drawingName.trim()}
                >
                  💾 Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="arte-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🎨 Arte Emocional</div>
            <p>Donde los sentimientos se convierten en colores</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ArteEmociones;