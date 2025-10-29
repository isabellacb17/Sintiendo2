import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Historial.css';

const Historial = () => {
  const [datosNinos, setDatosNinos] = useState([]);
  const [ninoSeleccionado, setNinoSeleccionado] = useState(null);
  const [filtroTiempo, setFiltroTiempo] = useState('semana');
  const [cargando, setCargando] = useState(true);
  const [desplegableAbierto, setDesplegableAbierto] = useState(false);

  // Datos de ejemplo para el historial
  const datosEjemplo = {
    niños: [
      {
        id: 1,
        nombre: "Ana García",
        historial: {
          "Enero 2024": {
            dias: [
              {
                fecha: "2024-01-15",
                dia: "Lun",
                emociones: [
                  { emocion: "feliz", cantidad: 3 },
                  { emocion: "emocionado", cantidad: 2 }
                ]
              },
              {
                fecha: "2024-01-16",
                dia: "Mar",
                emociones: [
                  { emocion: "triste", cantidad: 1 },
                  { emocion: "feliz", cantidad: 1 },
                  { emocion: "aburrido", cantidad: 2 }
                ]
              },
              {
                fecha: "2024-01-17",
                dia: "Mié",
                emociones: [
                  { emocion: "feliz", cantidad: 4 },
                  { emocion: "emocionado", cantidad: 1 }
                ]
              },
              {
                fecha: "2024-01-18",
                dia: "Jue",
                emociones: [
                  { emocion: "aburrido", cantidad: 1 },
                  { emocion: "triste", cantidad: 2 }
                ]
              }
            ]
          },
          "Diciembre 2023": {
            dias: [
              {
                fecha: "2023-12-20",
                dia: "Mié",
                emociones: [
                  { emocion: "feliz", cantidad: 2 },
                  { emocion: "emocionado", cantidad: 3 }
                ]
              },
              {
                fecha: "2023-12-21",
                dia: "Jue",
                emociones: [
                  { emocion: "triste", cantidad: 1 },
                  { emocion: "aburrido", cantidad: 1 }
                ]
              }
            ]
          }
        }
      },
      {
        id: 2,
        nombre: "Carlos López",
        historial: {
          "Enero 2024": {
            dias: [
              {
                fecha: "2024-01-15",
                dia: "Lun",
                emociones: [
                  { emocion: "feliz", cantidad: 2 },
                  { emocion: "emocionado", cantidad: 3 }
                ]
              },
              {
                fecha: "2024-01-16",
                dia: "Mar",
                emociones: [
                  { emocion: "feliz", cantidad: 4 },
                  { emocion: "aburrido", cantidad: 1 }
                ]
              }
            ]
          }
        }
      }
    ]
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setCargando(true);
      // Simular carga de datos
      setTimeout(() => {
        setDatosNinos(datosEjemplo.niños);
        if (datosEjemplo.niños.length > 0) {
          setNinoSeleccionado(datosEjemplo.niños[0]);
        }
        setCargando(false);
      }, 1000);
    } catch (error) {
      console.error('Error cargando historial:', error);
      setCargando(false);
    }
  };

  const cambiarNino = (nino) => {
    setNinoSeleccionado(nino);
    setDesplegableAbierto(false);
  };

  const alternarDesplegable = () => {
    setDesplegableAbierto(!desplegableAbierto);
  };

  const obtenerColorEmocion = (emocion) => {
    switch(emocion) {
      case 'feliz': return '#F59E0B';
      case 'triste': return '#3B82F6';
      case 'aburrido': return '#10B981';
      case 'emocionado': return '#EC4899';
      default: return '#8B5CF6';
    }
  };

  const obtenerIconoEmocion = (emocion) => {
    switch(emocion) {
      case 'feliz': return '😊';
      case 'triste': return '😢';
      case 'aburrido': return '😴';
      case 'emocionado': return '🎉';
      default: return '😊';
    }
  };

  if (cargando) {
    return (
      <div className="historial-container">
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="historial-container">
      {/* Burbujas flotantes de fondo */}
      <div className="floating-bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>

      {/* Encabezado */}
      <header className="historial-header">
        <div className="logo-text">Sintiendo</div>
        <div className="header-actions">
          <Link to="/stats" className="btn-action">
            ← Volver a Estadísticas
          </Link>
          <Link to="/profile" className="btn-action">
            📊 Ir al Perfil
          </Link>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="historial-content">
        <div className="historial-card">
          
          {/* TÍTULO Y SUBTÍTULO - CENTRADOS */}
          <div className="header-section">
            <h1 className="page-title">Historial Emocional</h1>
            <p className="page-subtitle">Revisa el registro completo de emociones</p>
          </div>

          {/* SELECTOR DE NIÑO - CENTRADO */}
          <div className="selector-section">
            <div className="selector-label">Selecciona un niño:</div>
            <div className="child-dropdown">
              <div 
                className={`dropdown-header ${desplegableAbierto ? 'active' : ''}`}
                onClick={alternarDesplegable}
              >
                <span>
                  {ninoSeleccionado ? ninoSeleccionado.nombre : 'Seleccionar niño'}
                </span>
                <span className="dropdown-icon">▼</span>
              </div>
              
              {desplegableAbierto && (
                <div className="dropdown-list show">
                  {datosNinos.map((nino) => (
                    <div
                      key={nino.id}
                      className={`dropdown-item ${ninoSeleccionado?.id === nino.id ? 'active' : ''}`}
                      onClick={() => cambiarNino(nino)}
                    >
                      <span>{nino.nombre}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* FILTROS DE TIEMPO - CENTRADOS */}
          <div className="filters-section">
            <div className="time-filters">
              <button 
                className={`time-filter-btn ${filtroTiempo === 'semana' ? 'active' : ''}`}
                onClick={() => setFiltroTiempo('semana')}
              >
                Esta Semana
              </button>
              <button 
                className={`time-filter-btn ${filtroTiempo === 'mes' ? 'active' : ''}`}
                onClick={() => setFiltroTiempo('mes')}
              >
                Este Mes
              </button>
              <button 
                className={`time-filter-btn ${filtroTiempo === 'todos' ? 'active' : ''}`}
                onClick={() => setFiltroTiempo('todos')}
              >
                Todo el Tiempo
              </button>
            </div>
          </div>

          {/* HISTORIAL - ORGANIZADO EN COLUMNAS */}
          <div className="history-content">
            {ninoSeleccionado && ninoSeleccionado.historial ? (
              Object.entries(ninoSeleccionado.historial).map(([mes, datosMes]) => (
                <div key={mes} className="month-section">
                  <h3 className="month-title">{mes}</h3>
                  <div className="days-grid">
                    {datosMes.dias.map((dia, index) => (
                      <div key={index} className="day-card">
                        <div className="day-header">
                          <span className="day-name">{dia.dia}</span>
                          <span className="day-date">{dia.fecha}</span>
                        </div>
                        <div className="emotions-list">
                          {dia.emociones.map((emocion, idx) => (
                            <div 
                              key={idx} 
                              className="emotion-record"
                              style={{ color: obtenerColorEmocion(emocion.emocion) }}
                            >
                              <span className="emotion-name">
                                {obtenerIconoEmocion(emocion.emocion)} 
                                {emocion.emocion.charAt(0).toUpperCase() + emocion.emocion.slice(1)}
                              </span>
                              <span className="emotion-count">{emocion.cantidad}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-history">
                No hay registros de historial disponibles
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Historial;