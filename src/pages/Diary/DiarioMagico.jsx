import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DiarioMagico.css';

const DiarioMagico = () => {
  const [entradas, setEntradas] = useState([]);
  const [nuevaEntrada, setNuevaEntrada] = useState({
    titulo: '',
    contenido: '',
    emocion: '',
    color: '#FFD93D',
    fecha: new Date().toISOString().split('T')[0]
  });
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [entradaSeleccionada, setEntradaSeleccionada] = useState(null);

  const emociones = [
    { nombre: 'Felicidad', emoji: '😊', color: '#FFD93D', descripcion: 'Me siento alegre y contento' },
    { nombre: 'Tristeza', emoji: '😢', color: '#4FACFE', descripcion: 'Me siento apenado o melancólico' },
    { nombre: 'Enfado', emoji: '😠', color: '#FF6B6B', descripcion: 'Me siento enojado o frustrado' },
    { nombre: 'Miedo', emoji: '😨', color: '#A166AB', descripcion: 'Me siento asustado o preocupado' },
    { nombre: 'Sorpresa', emoji: '😲', color: '#FD6E6A', descripcion: 'Me siento sorprendido o asombrado' },
    { nombre: 'Amor', emoji: '😍', color: '#FF6B9D', descripcion: 'Me siento amado y cariñoso' },
    { nombre: 'Calma', emoji: '😌', color: '#6BCF7F', descripcion: 'Me siento tranquilo y relajado' },
    { nombre: 'Emoción', emoji: '🤩', color: '#FF8E53', descripcion: 'Me siento emocionado y entusiasmado' }
  ];

  // Cargar entradas del localStorage al iniciar
  useEffect(() => {
    const entradasGuardadas = localStorage.getItem('diarioMagico');
    if (entradasGuardadas) {
      setEntradas(JSON.parse(entradasGuardadas));
    }
  }, []);

  // Guardar entradas en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('diarioMagico', JSON.stringify(entradas));
  }, [entradas]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNuevaEntrada(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const seleccionarEmocion = (emocion) => {
    setNuevaEntrada(prev => ({
      ...prev,
      emocion: emocion.nombre,
      color: emocion.color
    }));
  };

  const contarPalabras = (texto) => {
    const palabras = texto.trim().split(/\s+/).filter(palabra => palabra.length > 0);
    return palabras.length;
  };

  const guardarEntrada = (e) => {
    e.preventDefault();
    
    if (!nuevaEntrada.titulo.trim() || !nuevaEntrada.contenido.trim() || !nuevaEntrada.emocion) {
      alert('¡Completa todos los campos mágicos! ✨');
      return;
    }

    const entradaCompleta = {
      ...nuevaEntrada,
      id: Date.now(),
      fechaCompleta: new Date().toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      timestamp: new Date().toISOString(),
      palabras: contarPalabras(nuevaEntrada.contenido)
    };

    setEntradas(prev => [entradaCompleta, ...prev]);
    setNuevaEntrada({
      titulo: '',
      contenido: '',
      emocion: '',
      color: '#FFD93D',
      fecha: new Date().toISOString().split('T')[0]
    });
    setMostrarFormulario(false);
  };

  const eliminarEntrada = (id) => {
    if (window.confirm('¿Estás seguro de que quieres borrar esta entrada mágica? ✨')) {
      setEntradas(prev => prev.filter(entrada => entrada.id !== id));
    }
  };

  const obtenerEmocion = (nombreEmocion) => {
    return emociones.find(emocion => emocion.nombre === nombreEmocion) || emociones[0];
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const totalPalabras = entradas.reduce((total, entrada) => total + contarPalabras(entrada.contenido), 0);

  return (
    <div className="diario-magico-container">
      {/* Header */}
      <header className="diario-header">
        <div className="header-content">
          <Link to="/index-nino" className="back-button"> {/* CAMBIADO: de "/" a "/index-nino" */}
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Diario Mágico de Emociones</h1>
            <div className="header-emoji">📖✨</div>
          </div>
          <div className="header-actions">
            <button 
              className="nueva-entrada-btn"
              onClick={() => setMostrarFormulario(true)}
            >
              <span className="btn-emoji">✨</span>
              Nueva Entrada Mágica
            </button>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="diario-main">
        {/* Formulario de Nueva Entrada */}
        {mostrarFormulario && (
          <div className="formulario-overlay">
            <div className="formulario-container">
              <div className="formulario-header">
                <h2>✨ Escribe tu Sentimiento Mágico</h2>
                <button 
                  className="cerrar-formulario"
                  onClick={() => setMostrarFormulario(false)}
                >
                  ❌
                </button>
              </div>
              
              <form onSubmit={guardarEntrada} className="formulario-entrada">
                <div className="campo-formulario">
                  <label>📝 Título Mágico:</label>
                  <input
                    type="text"
                    name="titulo"
                    value={nuevaEntrada.titulo}
                    onChange={handleInputChange}
                    placeholder="¿Cómo te sientes hoy?"
                    maxLength={50}
                  />
                </div>

                <div className="campo-formulario">
                  <label>📅 Fecha Mágica:</label>
                  <input
                    type="date"
                    name="fecha"
                    value={nuevaEntrada.fecha}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="campo-formulario">
                  <label>🎭 Elige tu Emoción Mágica:</label>
                  <div className="emociones-grid">
                    {emociones.map((emocion, index) => (
                      <button
                        key={index}
                        type="button"
                        className={`emocion-btn ${nuevaEntrada.emocion === emocion.nombre ? 'selected' : ''}`}
                        style={{ 
                          borderColor: emocion.color,
                          background: nuevaEntrada.emocion === emocion.nombre ? `${emocion.color}20` : 'white'
                        }}
                        onClick={() => seleccionarEmocion(emocion)}
                      >
                        <span className="emocion-emoji">{emocion.emoji}</span>
                        <span className="emocion-nombre">{emocion.nombre}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="campo-formulario">
                  <label>📖 Tu Historia Mágica:</label>
                  <textarea
                    name="contenido"
                    value={nuevaEntrada.contenido}
                    onChange={handleInputChange}
                    placeholder="Escribe aquí todo lo que sientes... ¡No hay límites para la magia! ✨"
                    rows={6}
                    maxLength={1000}
                  />
                  <div className="contador-caracteres">
                    {nuevaEntrada.contenido.length}/1000 caracteres • {contarPalabras(nuevaEntrada.contenido)} palabras mágicas
                  </div>
                </div>

                <div className="formulario-acciones">
                  <button type="button" className="btn-cancelar" onClick={() => setMostrarFormulario(false)}>
                    ❌ Cancelar
                  </button>
                  <button type="submit" className="btn-guardar">
                    💾 Guardar Entrada Mágica
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Lista de Entradas */}
        <div className="entradas-container">
          {entradas.length === 0 ? (
            <div className="diario-vacio">
              <div className="vacio-emoji">📖</div>
              <h3>¡Tu diario mágico está esperando tus historias!</h3>
              <p>Presiona el botón "Nueva Entrada Mágica" para comenzar tu aventura emocional</p>
              <button 
                className="btn-primera-entrada"
                onClick={() => setMostrarFormulario(true)}
              >
                ✨ Escribir Mi Primera Entrada Mágica
              </button>
            </div>
          ) : (
            <>
              <div className="estadisticas-diario">
                <div className="estadistica">
                  <span className="estadistica-numero">{entradas.length}</span>
                  <span className="estadistica-texto">Entradas Mágicas</span>
                </div>
                <div className="estadistica">
                  <span className="estadistica-numero">
                    {new Set(entradas.map(e => e.emocion)).size}
                  </span>
                  <span className="estadistica-texto">Emociones Diferentes</span>
                </div>
                <div className="estadistica">
                  <span className="estadistica-numero">
                    {totalPalabras}
                  </span>
                  <span className="estadistica-texto">Palabras Mágicas</span>
                </div>
              </div>

              <div className="entradas-grid">
                {entradas.map((entrada) => {
                  const emocionData = obtenerEmocion(entrada.emocion);
                  return (
                    <div 
                      key={entrada.id} 
                      className="entrada-card"
                      style={{ borderLeft: `5px solid ${emocionData.color}` }}
                    >
                      <div className="entrada-header">
                        <div className="entrada-emocion">
                          <span className="emocion-icono">{emocionData.emoji}</span>
                          <span className="emocion-titulo">{entrada.emocion}</span>
                        </div>
                        <button 
                          className="btn-eliminar"
                          onClick={() => eliminarEntrada(entrada.id)}
                          title="Eliminar entrada"
                        >
                          🗑️
                        </button>
                      </div>
                      
                      <div className="entrada-titulo">{entrada.titulo}</div>
                      
                      <div className="entrada-fecha">
                        📅 {formatearFecha(entrada.timestamp)}
                      </div>
                      
                      <div className="entrada-contenido">
                        {entrada.contenido}
                      </div>
                      
                      <div className="entrada-footer">
                        <div 
                          className="color-emocion"
                          style={{ background: emocionData.color }}
                          title={`Color de ${entrada.emocion}`}
                        ></div>
                        <div className="entrada-longitud">
                          {contarPalabras(entrada.contenido)} palabras mágicas
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="diario-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">📖 Diario Mágico de Emociones</div>
            <p>Donde tus sentimientos se convierten en palabras mágicas</p>
          </div>
          <div className="footer-tips">
            <span className="tip-emoji">💫</span>
            <span>Consejo: Escribe todos los días para conocer mejor tus emociones</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DiarioMagico;