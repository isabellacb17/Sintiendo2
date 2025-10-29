import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './reportes.css';

const Reportes = () => {
  const [ninoSeleccionado, setNinoSeleccionado] = useState(null);
  const [desplegableAbierto, setDesplegableAbierto] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    fecha: '',
    observaciones: '',
    emociones: '',
    recomendaciones: ''
  });

  // Datos de ejemplo
  const datosNinos = [
    {
      id: 1,
      nombre: "Lucas Martinez",
      actividadesTotales: 32,
      emocionDominante: "Aburrimiento",
      progreso: "Bueno",
      ultimoInforme: "2025-10-19"
    },
    {
      id: 2,
      nombre: "Ana García",
      actividadesTotales: 28,
      emocionDominante: "Felicidad",
      progreso: "Excelente",
      ultimoInforme: "2025-10-18"
    }
  ];

  useEffect(() => {
    // Seleccionar el primer niño por defecto
    if (datosNinos.length > 0 && !ninoSeleccionado) {
      setNinoSeleccionado(datosNinos[0]);
    }
  }, []);

  const alternarDesplegable = () => {
    setDesplegableAbierto(!desplegableAbierto);
  };

  const cambiarNino = (nino) => {
    setNinoSeleccionado(nino);
    setDesplegableAbierto(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerarInforme = () => {
    if (!formData.titulo || !formData.fecha) {
      alert('Por favor, completa los campos obligatorios (*)');
      return;
    }
    alert('Informe generado exitosamente');
    // Aquí iría la lógica para guardar el informe
  };

  const handleGuardarBorrador = () => {
    alert('Borrador guardado exitosamente');
    // Aquí iría la lógica para guardar como borrador
  };

  return (
    <div className="reports-container">
      {/* Burbujas flotantes de fondo */}
      <div className="floating-bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>

      {/* Encabezado */}
      <header className="reports-header">
        <div className="logo-text">SINTIENDO</div>
        <div className="header-actions">
          <Link to="/profile" className="btn-dashboard">
            ← Volver al Perfil
          </Link>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="reports-content">
        <div className="reports-card">
          <h1 className="page-title">Informes Psicológicos</h1>
          <p className="page-subtitle">Genera y gestiona informes psicológicos detallados</p>

          {/* Selector de niño */}
          <div className="child-selector">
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

          {/* Layout de una columna - RESUMEN ENCIMA DEL FORMULARIO */}
          <div className="reports-layout">
            {/* Resumen del niño - AHORA ENCIMA */}
            {ninoSeleccionado && (
              <div className="child-summary">
                <h3 className="summary-title">Resumen del Niño</h3>
                <div className="summary-grid">
                  <div className="summary-item">
                    <div className="summary-value">{ninoSeleccionado.actividadesTotales}</div>
                    <div className="summary-label">Actividades Totales</div>
                  </div>
                  <div className="summary-item">
                    <div className="summary-value">{ninoSeleccionado.emocionDominante}</div>
                    <div className="summary-label">Emoción Dominante</div>
                  </div>
                  <div className="summary-item">
                    <div className="summary-value">{ninoSeleccionado.progreso}</div>
                    <div className="summary-label">Progreso</div>
                  </div>
                  <div className="summary-item">
                    <div className="summary-value">{ninoSeleccionado.ultimoInforme}</div>
                    <div className="summary-label">Último Informe</div>
                  </div>
                </div>
              </div>
            )}

            {/* Formulario de informe - AHORA DEBAJO */}
            <div className="report-form">
              <h3 className="form-title">Nuevo Informe Psicológico</h3>
              
              <div className="form-group">
                <label className="form-label required" htmlFor="titulo">
                  Título del Informe
                </label>
                <input 
                  type="text" 
                  id="titulo" 
                  className="form-input" 
                  value={formData.titulo}
                  onChange={(e) => handleInputChange('titulo', e.target.value)}
                  placeholder="Ej: Evaluación mensual - Octubre 2024"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required" htmlFor="fecha">
                    Fecha
                  </label>
                  <input 
                    type="date" 
                    id="fecha" 
                    className="form-input" 
                    value={formData.fecha}
                    onChange={(e) => handleInputChange('fecha', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="observaciones">
                  Observaciones
                </label>
                <textarea 
                  id="observaciones" 
                  className="form-textarea" 
                  value={formData.observaciones}
                  onChange={(e) => handleInputChange('observaciones', e.target.value)}
                  placeholder="Describe las observaciones principales..."
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="emociones">
                  Análisis Emocional
                </label>
                <textarea 
                  id="emociones" 
                  className="form-textarea" 
                  value={formData.emociones}
                  onChange={(e) => handleInputChange('emociones', e.target.value)}
                  placeholder="Analiza las emociones predominantes..."
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="recomendaciones">
                  Recomendaciones
                </label>
                <textarea 
                  id="recomendaciones" 
                  className="form-textarea" 
                  value={formData.recomendaciones}
                  onChange={(e) => handleInputChange('recomendaciones', e.target.value)}
                  placeholder="Proporciona recomendaciones para el desarrollo..."
                />
              </div>

              <div className="action-buttons">
                <button className="btn btn-primary" onClick={handleGenerarInforme}>
                  📄 Generar Informe
                </button>
                <button className="btn btn-success" onClick={handleGuardarBorrador}>
                  💾 Guardar Borrador
                </button>
                <button className="btn btn-warning">
                  📤 Exportar PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reportes;