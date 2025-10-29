import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ArteEmociones.css';

const ArteEmociones = () => {
  const [colorSeleccionado, setColorSeleccionado] = useState('#FF6B6B');
  const [grosorPincel, setGrosorPincel] = useState(5);
  const [herramienta, setHerramienta] = useState('pincel');
  const [colorFondo, setColorFondo] = useState('#FFFFFF');
  const [mostrarGuia, setMostrarGuia] = useState(false);
  const [dibujoGuardado, setDibujoGuardado] = useState(false);
  const [mostrarInstrucciones, setMostrarInstrucciones] = useState(true);

  const canvasRef = useRef(null);
  const contextoRef = useRef(null);
  const estaDibujando = useRef(false);

  const coloresMagicos = [
    { nombre: 'Rojo Mágico', color: '#FF6B6B', emoji: '🔴' },
    { nombre: 'Amarillo Sol', color: '#FFD93D', emoji: '🟡' },
    { nombre: 'Azul Cielo', color: '#4FACFE', emoji: '🔵' },
    { nombre: 'Verde Naturaleza', color: '#6BCF7F', emoji: '🟢' },
    { nombre: 'Morado Misterioso', color: '#8B5CF6', emoji: '🟣' },
    { nombre: 'Rosa Amor', color: '#FF6B9D', emoji: '💖' },
    { nombre: 'Naranja Energía', color: '#FF8E53', emoji: '🟠' },
    { nombre: 'Turquesa Mar', color: '#4ECDC4', emoji: '💎' },
    { nombre: 'Dorado Brillante', color: '#FFD700', emoji: '⭐' },
    { nombre: 'Arcoíris', color: 'rainbow', emoji: '🌈' }
  ];

  const grosoresPincel = [
    { tamaño: 2, nombre: 'Fino', emoji: '✏️' },
    { tamaño: 5, nombre: 'Mediano', emoji: '🖌️' },
    { tamaño: 10, nombre: 'Grueso', emoji: '🖍️' },
    { tamaño: 15, nombre: 'Super Grueso', emoji: '🎨' }
  ];

  const herramientas = [
    { tipo: 'pincel', nombre: 'Pincel Mágico', emoji: '🖌️' },
    { tipo: 'lapiz', nombre: 'Lápiz Creativo', emoji: '✏️' },
    { tipo: 'spray', nombre: 'Spray Divertido', emoji: '💦' },
    { tipo: 'goma', nombre: 'Goma Mágica', emoji: '🧽' }
  ];

  const fondosCreativos = [
    { color: '#FFFFFF', nombre: 'Blanco', emoji: '⬜' },
    { color: '#FFF9F0', nombre: 'Crema', emoji: '📜' },
    { color: '#E3F2FD', nombre: 'Cielo', emoji: '☁️' },
    { color: '#E8F5E8', nombre: 'Naturaleza', emoji: '🌿' },
    { color: '#FFF3E0', nombre: 'Atardecer', emoji: '🌅' },
    { color: '#FCE4EC', nombre: 'Algodón', emoji: '🌸' }
  ];

  const guiasEmociones = [
    { emocion: 'Felicidad', emoji: '😊', color: '#FFD93D', ejemplo: 'Sol, flores, arcoíris' },
    { emocion: 'Tristeza', emoji: '😢', color: '#4FACFE', ejemplo: 'Nubes, lluvia, paraguas' },
    { emocion: 'Enfado', emoji: '😠', color: '#FF6B6B', ejemplo: 'Rayos, fuego, tormenta' },
    { emocion: 'Miedo', emoji: '😨', color: '#A166AB', ejemplo: 'Sombras, laberintos, fantasmas' },
    { emocion: 'Sorpresa', emoji: '😲', color: '#FD6E6A', ejemplo: 'Regalos, explosiones, cohetes' },
    { emocion: 'Amor', emoji: '😍', color: '#FF6B9D', ejemplo: 'Corazones, abrazos, amigos' }
  ];

  // Ocultar instrucciones después de 5 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setMostrarInstrucciones(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Inicializar canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const contexto = canvas.getContext('2d');
    
    // Configurar canvas
    canvas.width = 800;
    canvas.height = 600;
    canvas.style.width = '800px';
    canvas.style.height = '600px';
    
    contexto.lineCap = 'round';
    contexto.lineJoin = 'round';
    contexto.strokeStyle = colorSeleccionado;
    contexto.lineWidth = grosorPincel;
    contextoRef.current = contexto;

    // Limpiar canvas con color de fondo
    contexto.fillStyle = colorFondo;
    contexto.fillRect(0, 0, canvas.width, canvas.height);
  }, [colorFondo]);

  // Actualizar color y grosor cuando cambian
  useEffect(() => {
    if (contextoRef.current) {
      if (herramienta !== 'goma') {
        contextoRef.current.strokeStyle = colorSeleccionado;
      }
      contextoRef.current.lineWidth = grosorPincel;
    }
  }, [colorSeleccionado, grosorPincel, herramienta]);

  // Función para empezar a dibujar
  const empezarDibujo = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    contextoRef.current.beginPath();
    contextoRef.current.moveTo(x, y);
    estaDibujando.current = true;
  };

  // Función para dibujar
  const dibujar = (e) => {
    if (!estaDibujando.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (herramienta === 'spray') {
      // Efecto spray
      contextoRef.current.fillStyle = colorSeleccionado === 'rainbow' 
        ? `hsl(${Math.random() * 360}, 100%, 50%)` 
        : colorSeleccionado;
      
      for (let i = 0; i < 5; i++) {
        const sprayX = x + (Math.random() - 0.5) * 20;
        const sprayY = y + (Math.random() - 0.5) * 20;
        contextoRef.current.beginPath();
        contextoRef.current.arc(sprayX, sprayY, grosorPincel / 3, 0, Math.PI * 2);
        contextoRef.current.fill();
      }
    } else if (herramienta === 'goma') {
      // Goma de borrar
      contextoRef.current.save();
      contextoRef.current.globalCompositeOperation = 'destination-out';
      contextoRef.current.beginPath();
      contextoRef.current.arc(x, y, grosorPincel, 0, Math.PI * 2);
      contextoRef.current.fill();
      contextoRef.current.restore();
    } else {
      // Pincel o lápiz normal
      if (colorSeleccionado === 'rainbow') {
        contextoRef.current.strokeStyle = `hsl(${Math.random() * 360}, 100%, 50%)`;
      } else {
        contextoRef.current.strokeStyle = colorSeleccionado;
      }
      contextoRef.current.lineTo(x, y);
      contextoRef.current.stroke();
    }
  };

  // Función para terminar de dibujar
  const terminarDibujo = () => {
    contextoRef.current.closePath();
    estaDibujando.current = false;
    
    // Restaurar el color seleccionado después de terminar de dibujar
    if (herramienta !== 'goma') {
      contextoRef.current.strokeStyle = colorSeleccionado === 'rainbow' ? '#FF6B6B' : colorSeleccionado;
    }
  };

  // Limpiar canvas
  const limpiarCanvas = () => {
    const canvas = canvasRef.current;
    const contexto = contextoRef.current;
    
    contexto.fillStyle = colorFondo;
    contexto.fillRect(0, 0, canvas.width, canvas.height);
    setDibujoGuardado(false);
  };

  // Guardar dibujo
  const guardarDibujo = () => {
    const canvas = canvasRef.current;
    const enlace = document.createElement('a');
    enlace.download = `mi-dibujo-magico-${new Date().getTime()}.png`;
    enlace.href = canvas.toDataURL();
    enlace.click();
    setDibujoGuardado(true);
  };

  return (
    <div className="arte-emociones-container">
      {/* Header */}
      <header className="arte-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button"> {/* CAMBIADO: de "/" a "/index-nino" */}
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Estudio de Arte Mágico</h1>
            <div className="header-emoji">🎨✨</div>
          </div>
          <div className="header-actions">
            <button 
              className={`guia-btn ${mostrarGuia ? 'active' : ''}`}
              onClick={() => setMostrarGuia(!mostrarGuia)}
            >
              {mostrarGuia ? '❌' : '💡'} Guía de Emociones
            </button>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="arte-main">
        <div className={`arte-layout ${mostrarGuia ? 'with-guia' : ''}`}>
          {/* Panel de Herramientas */}
          <aside className="panel-herramientas">
            {/* Colores Mágicos */}
            <section className="herramientas-section">
              <h3>🎨 Colores Mágicos</h3>
              <div className="colores-grid">
                {coloresMagicos.map((colorObj, index) => (
                  <button
                    key={index}
                    className={`color-btn ${colorSeleccionado === colorObj.color ? 'selected' : ''}`}
                    style={{ 
                      background: colorObj.color === 'rainbow' 
                        ? 'linear-gradient(45deg, #FF6B6B, #FFD93D, #6BCF7F, #4FACFE, #8B5CF6, #FF6B9D)'
                        : colorObj.color 
                    }}
                    onClick={() => setColorSeleccionado(colorObj.color)}
                    title={colorObj.nombre}
                  >
                    <span className="color-emoji">{colorObj.emoji}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Grosor del Pincel */}
            <section className="herramientas-section">
              <h3>📏 Tamaño Mágico</h3>
              <div className="grosores-grid">
                {grosoresPincel.map((grosor, index) => (
                  <button
                    key={index}
                    className={`grosor-btn ${grosorPincel === grosor.tamaño ? 'selected' : ''}`}
                    onClick={() => setGrosorPincel(grosor.tamaño)}
                    title={grosor.nombre}
                  >
                    <span className="grosor-emoji">{grosor.emoji}</span>
                    <div 
                      className="grosor-muestra"
                      style={{ width: `${grosor.tamaño * 2}px`, height: `${grosor.tamaño * 2}px` }}
                    ></div>
                  </button>
                ))}
              </div>
            </section>

            {/* Herramientas */}
            <section className="herramientas-section">
              <h3>🛠️ Herramientas Creativas</h3>
              <div className="herramientas-grid">
                {herramientas.map((herramientaObj, index) => (
                  <button
                    key={index}
                    className={`herramienta-btn ${herramienta === herramientaObj.tipo ? 'selected' : ''}`}
                    onClick={() => setHerramienta(herramientaObj.tipo)}
                    title={herramientaObj.nombre}
                  >
                    <span className="herramienta-emoji">{herramientaObj.emoji}</span>
                    <span className="herramienta-texto">{herramientaObj.nombre}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Fondos Creativos */}
            <section className="herramientas-section">
              <h3>🌄 Fondos Mágicos</h3>
              <div className="fondos-grid">
                {fondosCreativos.map((fondo, index) => (
                  <button
                    key={index}
                    className={`fondo-btn ${colorFondo === fondo.color ? 'selected' : ''}`}
                    style={{ background: fondo.color }}
                    onClick={() => setColorFondo(fondo.color)}
                    title={fondo.nombre}
                  >
                    <span className="fondo-emoji">{fondo.emoji}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Acciones */}
            <section className="herramientas-section">
              <h3>⚡ Acciones Mágicas</h3>
              <div className="acciones-grid">
                <button className="accion-btn limpiar" onClick={limpiarCanvas}>
                  <span className="accion-emoji">🧹</span>
                  Limpiar Todo
                </button>
                <button className="accion-btn guardar" onClick={guardarDibujo}>
                  <span className="accion-emoji">💾</span>
                  Guardar Dibujo
                </button>
              </div>
              {dibujoGuardado && (
                <div className="guardado-exitoso">
                  <span className="exito-emoji">✅</span>
                  ¡Dibujo guardado con éxito!
                </div>
              )}
            </section>
          </aside>

          {/* Área de Dibujo */}
          <section className="area-dibujo">
            <div className="canvas-container">
              <canvas
                ref={canvasRef}
                className="canvas-dibujo"
                onMouseDown={empezarDibujo}
                onMouseMove={dibujar}
                onMouseUp={terminarDibujo}
                onMouseLeave={terminarDibujo}
                onTouchStart={(e) => {
                  e.preventDefault();
                  empezarDibujo(e.touches[0]);
                }}
                onTouchMove={(e) => {
                  e.preventDefault();
                  dibujar(e.touches[0]);
                }}
                onTouchEnd={terminarDibujo}
              />
              {mostrarInstrucciones && (
                <div className="canvas-overlay">
                  <div className="instrucciones-dibujo">
                    <h3>¡Pinta tus emociones con colores mágicos! ✨</h3>
                    <p>Usa los colores y herramientas para expresar cómo te sientes</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Guía de Emociones */}
          {mostrarGuia && (
            <aside className="guia-emociones">
              <h3>💡 Guía de Emociones para Pintar</h3>
              <div className="guias-grid">
                {guiasEmociones.map((guia, index) => (
                  <div key={index} className="guia-card" style={{ borderLeftColor: guia.color }}>
                    <div className="guia-header">
                      <span className="guia-emoji">{guia.emoji}</span>
                      <span className="guia-emocion">{guia.emocion}</span>
                    </div>
                    <div className="guia-ejemplo">
                      <strong>Puedes dibujar:</strong> {guia.ejemplo}
                    </div>
                    <div className="guia-color" style={{ background: guia.color }}></div>
                  </div>
                ))}
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="arte-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">🎨 Estudio de Arte Mágico</div>
            <p>Donde las emociones se convierten en colores</p>
          </div>
          <div className="footer-tips">
            <span className="tip-emoji">💫</span>
            <span>Consejo: Mezcla colores para crear emociones nuevas</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ArteEmociones;