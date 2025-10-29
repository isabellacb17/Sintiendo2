import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Estadisticas.css';

const Estadisticas = () => {
  const [datosNinos, setDatosNinos] = useState([]);
  const [ninoSeleccionado, setNinoSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [desplegableAbierto, setDesplegableAbierto] = useState(false);
  const [notificaciones, setNotificaciones] = useState([]);
  const [panelNotificacionesAbierto, setPanelNotificacionesAbierto] = useState(false);

  // Datos de ejemplo para las estadísticas
  const datosEjemplo = {
    niños: [
      {
        id: 1,
        nombre: "Ana García",
        emociones: {
          feliz: 35,
          triste: 20,
          aburrido: 15,
          emocionado: 30
        },
        evolucionSemanal: {
          dias: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
          feliz: [3, 2, 4, 3, 5, 4, 3],
          triste: [1, 2, 1, 0, 1, 2, 1],
          aburrido: [2, 1, 1, 2, 0, 1, 2],
          emocionado: [2, 3, 2, 3, 2, 1, 3]
        }
      },
      {
        id: 2,
        nombre: "Carlos López",
        emociones: {
          feliz: 40,
          triste: 15,
          aburrido: 10,
          emocionado: 35
        },
        evolucionSemanal: {
          dias: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
          feliz: [4, 3, 5, 4, 5, 4, 4],
          triste: [1, 1, 0, 1, 0, 1, 0],
          aburrido: [1, 0, 1, 1, 0, 0, 1],
          emocionado: [2, 4, 2, 2, 3, 3, 3]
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
        
        // Seleccionar el primer niño por defecto
        if (datosEjemplo.niños.length > 0) {
          setNinoSeleccionado(datosEjemplo.niños[0]);
        }
        
        setCargando(false);
      }, 1500);
      
    } catch (error) {
      console.error('Error cargando estadísticas:', error);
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

  const alternarPanelNotificaciones = () => {
    setPanelNotificacionesAbierto(!panelNotificacionesAbierto);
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

  const obtenerColorEmocion = (emocion) => {
    switch(emocion) {
      case 'feliz': return '#F59E0B';
      case 'triste': return '#3B82F6';
      case 'aburrido': return '#10B981';
      case 'emocionado': return '#EC4899';
      default: return '#F59E0B';
    }
  };

  const obtenerFondoEmocion = (emocion) => {
    switch(emocion) {
      case 'feliz': return 'fondo-feliz';
      case 'triste': return 'fondo-triste';
      case 'aburrido': return 'fondo-aburrido';
      case 'emocionado': return 'fondo-emocionado';
      default: return 'fondo-feliz';
    }
  };

  // Calcular porcentaje total para el gráfico circular
  const calcularPorcentajeTotal = (emociones) => {
    if (!emociones) return 0;
    return Object.values(emociones).reduce((total, porcentaje) => total + porcentaje, 0);
  };

  // Obtener emoción dominante
  const obtenerEmocionDominante = (emociones) => {
    if (!emociones) return { emocion: 'feliz', porcentaje: 0 };
    
    const emocionDominante = Object.entries(emociones).reduce((max, [emocion, porcentaje]) => {
      return porcentaje > max.porcentaje ? { emocion, porcentaje } : max;
    }, { emocion: '', porcentaje: 0 });
    
    return emocionDominante;
  };

  if (cargando) {
    return (
      <div className="contenedor-estadisticas">
        <div className="cargando-overlay">
          <div className="cargando-spinner"></div>
        </div>
      </div>
    );
  }

  const emocionDominante = ninoSeleccionado ? 
    obtenerEmocionDominante(ninoSeleccionado.emociones) : 
    { emocion: 'feliz', porcentaje: 0 };

  const porcentajeTotal = ninoSeleccionado ? 
    calcularPorcentajeTotal(ninoSeleccionado.emociones) : 0;

  return (
    <div className="contenedor-estadisticas">
      {/* Burbujas flotantes de fondo */}
      <div className="burbujas-flotantes">
        <div className="burbuja"></div>
        <div className="burbuja"></div>
        <div className="burbuja"></div>
        <div className="burbuja"></div>
        <div className="burbuja"></div>
      </div>

      {/* Encabezado */}
      <header className="encabezado-estadisticas">
        <div className="logo-texto">Sintiendo</div>
        <div className="acciones-encabezado">
          <Link to="/profile" className="btn-panel">
            ← Volver al Perfil
          </Link>
          <Link to="/historial" className="btn-historial">
            📋 Historial
          </Link>
          <button 
            className="btn-notificacion"
            onClick={alternarPanelNotificaciones}
          >
            🔔
            {notificaciones.length > 0 && (
              <span className="badge-notificacion">{notificaciones.length}</span>
            )}
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="contenido-estadisticas">
        <div className="tarjeta-estadisticas">
          <h1 className="titulo-pagina">Estadísticas Emocionales</h1>
          <p className="subtitulo-pagina">Sigue el progreso emocional de tus niños</p>

          {/* Selector de niño */}
          <div className="selector-nino">
            <div className="etiqueta-selector">Selecciona un niño:</div>
            <div className="desplegable-nino">
              <div 
                className={`encabezado-desplegable ${desplegableAbierto ? 'activo' : ''}`}
                onClick={alternarDesplegable}
              >
                <span>
                  {ninoSeleccionado ? ninoSeleccionado.nombre : 'Seleccionar niño'}
                </span>
                <span className="icono-desplegable">▼</span>
              </div>
              
              {desplegableAbierto && (
                <div className="lista-desplegable mostrar">
                  {datosNinos.map((nino) => (
                    <div
                      key={nino.id}
                      className={`item-desplegable ${ninoSeleccionado?.id === nino.id ? 'activo' : ''}`}
                      onClick={() => cambiarNino(nino)}
                    >
                      <span>{nino.nombre}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Resumen de emociones */}
          {ninoSeleccionado && (
            <>
              <div className="resumen-estadisticas">
                {/* Gráfico circular ORIGINAL MEJORADO */}
                <div className="contenedor-grafico">
                  <h3 className="titulo-grafico">Distribución de Emociones</h3>
                  <div className="grafico-circular">
                    <div className="grafico-dona">
                      <div className="centro-dona">
                        <div className="porcentaje-total">{porcentajeTotal}%</div>
                        <div className="texto-centro">Total</div>
                      </div>
                    </div>
                    <div className="leyenda-grafico">
                      <div className="item-leyenda">
                        <div className="color-leyenda feliz"></div>
                        <div className="texto-leyenda">
                          <strong>Feliz:</strong> {ninoSeleccionado.emociones.feliz}%
                        </div>
                      </div>
                      <div className="item-leyenda">
                        <div className="color-leyenda triste"></div>
                        <div className="texto-leyenda">
                          <strong>Triste:</strong> {ninoSeleccionado.emociones.triste}%
                        </div>
                      </div>
                      <div className="item-leyenda">
                        <div className="color-leyenda aburrido"></div>
                        <div className="texto-leyenda">
                          <strong>Aburrido:</strong> {ninoSeleccionado.emociones.aburrido}%
                        </div>
                      </div>
                      <div className="item-leyenda">
                        <div className="color-leyenda emocionado"></div>
                        <div className="texto-leyenda">
                          <strong>Emocionado:</strong> {ninoSeleccionado.emociones.emocionado}%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Resumen emocional */}
                <div className="resumen-emocional">
                  <h3 className="titulo-resumen">Resumen Emocional</h3>
                  
                  <div className="emocion-dominante">
                    <div className="etiqueta-dominante">Emoción Dominante</div>
                    <div className="valor-dominante">
                      <span>{obtenerIconoEmocion(emocionDominante.emocion)}</span>
                      <span>{emocionDominante.emocion.charAt(0).toUpperCase() + emocionDominante.emocion.slice(1)}</span>
                      <span>({emocionDominante.porcentaje}%)</span>
                    </div>
                  </div>

                  <div className="detalles-emociones">
                    {Object.entries(ninoSeleccionado.emociones).map(([emocion, porcentaje]) => (
                      <div key={emocion} className="item-emocion">
                        <div className={`icono-emocion ${obtenerFondoEmocion(emocion)}`}>
                          {obtenerIconoEmocion(emocion)}
                        </div>
                        <div className="info-emocion">
                          <div className="nombre-emocion">
                            {emocion.charAt(0).toUpperCase() + emocion.slice(1)}
                          </div>
                          <div 
                            className="porcentaje-emocion"
                            style={{ color: obtenerColorEmocion(emocion) }}
                          >
                            {porcentaje}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Evolución semanal - GRÁFICO DE LÍNEAS ORIGINAL */}
              <div className="evolucion-semanal">
                <h3 className="titulo-grafico">Evolución Semanal</h3>
                <div className="grafico-lineas">
                  <div className="contenedor-lineas">
                    <div className="eje-y">
                      <span>5</span>
                      <span>4</span>
                      <span>3</span>
                      <span>2</span>
                      <span>1</span>
                      <span>0</span>
                    </div>
                    <div className="area-grafico">
                      <div className="lineas-container">
                        <div className="linea-emocion linea-feliz" title="Feliz"></div>
                        <div className="linea-emocion linea-triste" title="Triste"></div>
                        <div className="linea-emocion linea-aburrido" title="Aburrido"></div>
                        <div className="linea-emocion linea-emocionado" title="Emocionado"></div>
                        
                        <div className="puntos-container">
                          {ninoSeleccionado.evolucionSemanal.dias.map((_, index) => (
                            <div key={index} className="columna-puntos">
                              <div 
                                className="punto punto-feliz" 
                                title={`${ninoSeleccionado.evolucionSemanal.dias[index]}: Feliz - ${ninoSeleccionado.evolucionSemanal.feliz[index]}`}
                                style={{ marginBottom: `${ninoSeleccionado.evolucionSemanal.feliz[index] * 15}px` }}
                              ></div>
                              <div 
                                className="punto punto-triste" 
                                title={`${ninoSeleccionado.evolucionSemanal.dias[index]}: Triste - ${ninoSeleccionado.evolucionSemanal.triste[index]}`}
                                style={{ marginBottom: `${ninoSeleccionado.evolucionSemanal.triste[index] * 15}px` }}
                              ></div>
                              <div 
                                className="punto punto-aburrido" 
                                title={`${ninoSeleccionado.evolucionSemanal.dias[index]}: Aburrido - ${ninoSeleccionado.evolucionSemanal.aburrido[index]}`}
                                style={{ marginBottom: `${ninoSeleccionado.evolucionSemanal.aburrido[index] * 15}px` }}
                              ></div>
                              <div 
                                className="punto punto-emocionado" 
                                title={`${ninoSeleccionado.evolucionSemanal.dias[index]}: Emocionado - ${ninoSeleccionado.evolucionSemanal.emocionado[index]}`}
                                style={{ marginBottom: `${ninoSeleccionado.evolucionSemanal.emocionado[index] * 15}px` }}
                              ></div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="eje-x">
                        {ninoSeleccionado.evolucionSemanal.dias.map((dia) => (
                          <div key={dia} className="dia-eje">{dia}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="leyenda-grafico" style={{ flexDirection: 'row', justifyContent: 'center', marginTop: '2rem', gap: '2rem' }}>
                    <div className="item-leyenda">
                      <div className="color-leyenda feliz"></div>
                      <span>Feliz</span>
                    </div>
                    <div className="item-leyenda">
                      <div className="color-leyenda triste"></div>
                      <span>Triste</span>
                    </div>
                    <div className="item-leyenda">
                      <div className="color-leyenda aburrido"></div>
                      <span>Aburrido</span>
                    </div>
                    <div className="item-leyenda">
                      <div className="color-leyenda emocionado"></div>
                      <span>Emocionado</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Panel de notificaciones */}
      {panelNotificacionesAbierto && (
        <div className="panel-notificaciones mostrar">
          <div className="encabezado-notificaciones">
            <div className="titulo-notificaciones">Notificaciones</div>
            <button className="limpiar-notificaciones">Limpiar todo</button>
          </div>
          <div className="lista-notificaciones">
            {notificaciones.length === 0 ? (
              <div className="notificacion-vacia">No hay notificaciones</div>
            ) : (
              notificaciones.map(notificacion => (
                <div key={notificacion.id} className="item-notificacion">
                  <div className="texto-notificacion">{notificacion.mensaje}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Estadisticas;