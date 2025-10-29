import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CuentosEmocionales.css';

const CuentosEmocionales = () => {
  const [cuentoSeleccionado, setCuentoSeleccionado] = useState(null);
  const [emocionFiltro, setEmocionFiltro] = useState('todas');
  const [mostrarAnimacion, setMostrarAnimacion] = useState(false);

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

  const cuentos = [
    {
      id: 1,
      titulo: 'El Dragón de la Alegría',
      emocion: 'Felicidad',
      emoji: '😊',
      color: '#FFD93D',
      duracion: '5 min',
      edad: '3-6 años',
      contenido: `Érase una vez un pequeño dragón llamado Spark que no podía escupir fuego como los demás dragones. En su lugar, ¡escupía arcoíris de colores! Al principio, Spark se sentía diferente y triste, pero pronto descubrió que sus arcoíris hacían sonreír a todos los animales del bosque. Los conejos saltaban de felicidad, los pájaros cantaban melodías alegres y las flores crecían más brillantes. Spark aprendió que ser diferente era su superpoder especial para esparcir alegría por todo el reino.`,
      personajes: ['Spark el dragón', 'Conejos saltarines', 'Pájaros cantores'],
      moraleja: 'Tus diferencias son tus superpoderes especiales'
    },
    {
      id: 2,
      titulo: 'La Nube Tristona',
      emocion: 'Tristeza',
      emoji: '😢',
      color: '#4FACFE',
      duracion: '4 min',
      edad: '4-7 años',
      contenido: `Nubi era una nube que siempre estaba triste y lloraba gotitas de agua. Un día, sus lágrimas ayudaron a una flor marchita a recuperar su belleza, a un riachuelo seco a fluir nuevamente y a unos animalitos sedientos a beber agua fresca. Nubi comprendió que incluso la tristeza puede transformarse en algo hermoso y útil. Las demás nubes le dijeron: "Tus lágrimas son regalos para la tierra", y Nubi aprendió a aceptar todos sus sentimientos.`,
      personajes: ['Nubi la nube', 'Flor marchita', 'Animalitos del bosque'],
      moraleja: 'Todos los sentimientos tienen un propósito especial'
    },
    {
      id: 3,
      titulo: 'El Monstruo de la Ira',
      emocion: 'Enfado',
      emoji: '😠',
      color: '#FF6B6B',
      duracion: '6 min',
      edad: '5-8 años',
      contenido: `Furio era un monstruo que se enfadaba por todo: si el sol brillaba mucho, si llovía, si hacía viento. Un día, su enfado era tan grande que creó una tormenta mágica. Pero entonces conoció a Sofi, una niña valiente que le enseñó a respirar profundamente y a contar hasta diez. Juntos descubrieron que el enfado era como una nube negra que podía transformarse en energía para jugar y crear cosas maravillosas.`,
      personajes: ['Furio el monstruo', 'Sofi la valiente', 'Tormenta mágica'],
      moraleja: 'El enfado puede transformarse en energía creativa'
    },
    {
      id: 4,
      titulo: 'El Guardián de los Sueños',
      emocion: 'Miedo',
      emoji: '😨',
      color: '#A166AB',
      duracion: '7 min',
      edad: '6-9 años',
      contenido: `Pequeño Leo tenía miedo de la oscuridad y de los monstruos bajo su cama. Una noche, conoció a Lumi, el Guardián de los Sueños, quien le mostró que las sombras eran solo amigos juguetones y los ruidos misteriosos eran instrumentos musicales nocturnos. Juntos crearon una constelación de estrellas valientes que protegían su habitación. Leo aprendió que la valentía no es no tener miedo, sino enfrentarlo con imaginación.`,
      personajes: ['Leo el valiente', 'Lumi el guardián', 'Estrellas protectoras'],
      moraleja: 'La valentía vive dentro de cada uno de nosotros'
    },
    {
      id: 5,
      titulo: 'La Sorpresa Mágica',
      emocion: 'Sorpresa',
      emoji: '😲',
      color: '#FD6E6A',
      duracion: '5 min',
      edad: '3-6 años',
      contenido: `En el Jardín de las Maravillas, cada día traía una sorpresa diferente. Un día, las mariposas hablaban en rimas; otro día, los caracoles dejaban estelas de purpurina. Los animalitos aprendieron que la vida está llena de sorpresas mágicas esperando ser descubiertas. La mayor sorpresa de todas fue cuando descubrieron que ellos mismos podían crear magia con su imaginación y curiosidad.`,
      personajes: ['Mariposas parlantes', 'Caracoles mágicos', 'Animalitos curiosos'],
      moraleja: 'Cada día está lleno de sorpresas maravillosas'
    },
    {
      id: 6,
      titulo: 'El Jardín del Corazón',
      emocion: 'Amor',
      emoji: '😍',
      color: '#FF6B9D',
      duracion: '6 min',
      edad: '4-7 años',
      contenido: `En un jardín especial, las flores crecían con abrazos, las plantas se regaban con palabras cariñosas y los árboles daban frutos de amistad. Dos amigos, Rosa y Tomi, aprendieron que el amor era como el sol que ayuda a todo a crecer. Juntos cultivaron el jardín más hermoso, donde cada planta representaba un sentimiento bonito que compartían con todos los que visitaban su mágico jardín.`,
      personajes: ['Rosa la jardinera', 'Tomi el amigo', 'Plantas sentimentales'],
      moraleja: 'El amor hace crecer todo lo bonito'
    },
    {
      id: 7,
      titulo: 'El Río de la Calma',
      emocion: 'Calma',
      emoji: '😌',
      color: '#6BCF7F',
      duracion: '4 min',
      edad: '3-5 años',
      contenido: `Cuando los animalitos del bosque se sentían agitados o preocupados, visitaban el Río de la Calma. Sus aguas cantaban suaves melodías y sus piedras brillantes enseñaban a respirar tranquilo. Pipo, el conejo más inquieto, aprendió a escuchar el sonido del río y a sentir cómo la paz llenaba su corazón. Descubrió que la calma era como una canción suave que siempre estaba dentro de él.`,
      personajes: ['Pipo el conejo', 'Río cantarín', 'Piedras brillantes'],
      moraleja: 'La calma vive dentro de nuestro corazón'
    },
    {
      id: 8,
      titulo: 'La Aventura Más Emocionante',
      emocion: 'Emoción',
      emoji: '🤩',
      color: '#FF8E53',
      duracion: '8 min',
      edad: '5-9 años',
      contenido: `Lila y sus amigos emprendieron la aventura más emocionante: buscar el Tesoro de las Emociones. Cruzaron montañas de alegría, navegaron por ríos de sorpresa, exploraron cuevas de curiosidad y finalmente encontraron el tesoro... ¡que eran ellos mismos! Descubrieron que cada día es una nueva aventura llena de emociones por descubrir y que lo más valioso es compartirlas con los amigos.`,
      personajes: ['Lila la aventurera', 'Amigos valientes', 'Tesoro mágico'],
      moraleja: 'Cada día es una nueva aventura emocionante'
    }
  ];

  const cuentosFiltrados = emocionFiltro === 'todas' 
    ? cuentos 
    : cuentos.filter(cuento => cuento.emocion === emocionFiltro);

  const reproducirCuento = (cuento) => {
    setCuentoSeleccionado(cuento);
    setMostrarAnimacion(true);
    
    // Reproducir efecto de sonido mágico
    const audio = new Audio();
    audio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==";
    audio.play().catch(() => {});
  };

  const cerrarCuento = () => {
    setMostrarAnimacion(false);
    setTimeout(() => {
      setCuentoSeleccionado(null);
    }, 500);
  };

  const obtenerEmocion = (nombreEmocion) => {
    return emociones.find(emocion => emocion.nombre === nombreEmocion) || emociones[0];
  };

  return (
    <div className="cuentos-emocionales-container">
      {/* Header */}
      <header className="cuentos-header">
        <div className="header-content">
          <Link to="/" className="back-button">
            <span className="back-arrow">←</span>
            Volver al Inicio
          </Link>
          <div className="header-title">
            <h1>Cuentos Emocionales Mágicos</h1>
            <div className="header-emoji">📚✨</div>
          </div>
          <div className="header-actions">
            <div className="contador-cuentos">
              🎭 {cuentosFiltrados.length} Cuentos
            </div>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="cuentos-main">
        {/* Filtros de Emociones */}
        <section className="filtros-section">
          <div className="filtros-container">
            <h3>🎭 Elige una Emoción Mágica</h3>
            <div className="filtros-grid">
              <button
                className={`filtro-btn ${emocionFiltro === 'todas' ? 'active' : ''}`}
                onClick={() => setEmocionFiltro('todas')}
              >
                <span className="filtro-emoji">🌈</span>
                <span className="filtro-texto">Todos los Cuentos</span>
              </button>
              {emociones.map((emocion, index) => (
                <button
                  key={index}
                  className={`filtro-btn ${emocionFiltro === emocion.nombre ? 'active' : ''}`}
                  onClick={() => setEmocionFiltro(emocion.nombre)}
                  style={{ 
                    borderColor: emocion.color,
                    background: emocionFiltro === emocion.nombre ? `${emocion.color}20` : 'white'
                  }}
                >
                  <span className="filtro-emoji">{emocion.emoji}</span>
                  <span className="filtro-texto">{emocion.nombre}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Grid de Cuentos */}
        <section className="cuentos-grid-section">
          <div className="cuentos-header-info">
            <h2>📖 Biblioteca Mágica de Cuentos</h2>
            <p>Descubre historias que te ayudarán a entender y expresar tus emociones</p>
          </div>

          <div className="cuentos-grid">
            {cuentosFiltrados.map((cuento) => (
              <div 
                key={cuento.id} 
                className="cuento-card"
                style={{ borderLeft: `5px solid ${cuento.color}` }}
              >
                <div className="cuento-header">
                  <div className="cuento-emocion">
                    <span className="emocion-emoji">{cuento.emoji}</span>
                    <span className="emocion-nombre">{cuento.emocion}</span>
                  </div>
                  <div className="cuento-meta">
                    <span className="cuento-duracion">⏱️ {cuento.duracion}</span>
                    <span className="cuento-edad">👶 {cuento.edad}</span>
                  </div>
                </div>

                <div className="cuento-titulo">{cuento.titulo}</div>

                <div className="cuento-descripcion">
                  {cuento.contenido.substring(0, 120)}...
                </div>

                <div className="cuento-personajes">
                  <strong>Personajes mágicos:</strong> {cuento.personajes.join(', ')}
                </div>

                <div className="cuento-acciones">
                  <button 
                    className="btn-leer-cuento"
                    onClick={() => reproducirCuento(cuento)}
                    style={{ background: cuento.color }}
                  >
                    <span className="btn-emoji">📖</span>
                    Leer Cuento Mágico
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Modal del Cuento */}
        {cuentoSeleccionado && (
          <div className={`cuento-modal-overlay ${mostrarAnimacion ? 'show' : 'hide'}`}>
            <div className="cuento-modal">
              <div className="cuento-modal-header">
                <div className="cuento-modal-titulo">
                  <span className="titulo-emoji">{cuentoSeleccionado.emoji}</span>
                  <h2>{cuentoSeleccionado.titulo}</h2>
                </div>
                <button 
                  className="cerrar-modal"
                  onClick={cerrarCuento}
                >
                  ❌
                </button>
              </div>

              <div className="cuento-modal-content">
                <div className="cuento-info">
                  <div className="info-item">
                    <span className="info-emoji">🎭</span>
                    <span>Emoción: {cuentoSeleccionado.emocion}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-emoji">⏱️</span>
                    <span>Duración: {cuentoSeleccionado.duracion}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-emoji">👶</span>
                    <span>Edad: {cuentoSeleccionado.edad}</span>
                  </div>
                </div>

                <div className="cuento-contenido">
                  <div className="contenido-texto">
                    {cuentoSeleccionado.contenido.split('\n').map((parrafo, index) => (
                      <p key={index}>{parrafo}</p>
                    ))}
                  </div>
                </div>

                <div className="cuento-details">
                  <div className="detail-section">
                    <h4>🧙‍♂️ Personajes Mágicos</h4>
                    <div className="personajes-list">
                      {cuentoSeleccionado.personajes.map((personaje, index) => (
                        <span key={index} className="personaje-tag">
                          {personaje}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>💫 Moraleja Mágica</h4>
                    <div className="moraleja-texto">
                      {cuentoSeleccionado.moraleja}
                    </div>
                  </div>
                </div>

                <div className="cuento-actividades">
                  <h4>🎨 Actividad Mágica</h4>
                  <div className="actividad-content">
                    <p>💭 <strong>Preguntas para pensar:</strong></p>
                    <ul>
                      <li>¿Alguna vez te has sentido como {cuentoSeleccionado.personajes[0]}?</li>
                      <li>¿Qué harías tú en esta situación mágica?</li>
                      <li>¿Cómo puedes usar esta lección en tu vida?</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="cuento-modal-footer">
                <button 
                  className="btn-cerrar-cuento"
                  onClick={cerrarCuento}
                >
                  <span className="btn-emoji">✨</span>
                  Cerrar Cuento Mágico
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sección de Beneficios */}
        <section className="beneficios-section">
          <div className="beneficios-container">
            <h3>🌟 Beneficios de los Cuentos Emocionales</h3>
            <div className="beneficios-grid">
              <div className="beneficio-card">
                <div className="beneficio-emoji">💖</div>
                <h4>Desarrollo Emocional</h4>
                <p>Ayudan a los niños a identificar y expresar sus emociones de forma saludable</p>
              </div>
              <div className="beneficio-card">
                <div className="beneficio-emoji">🧠</div>
                <h4>Inteligencia Emocional</h4>
                <p>Fomentan la empatía y la comprensión de los sentimientos propios y ajenos</p>
              </div>
              <div className="beneficio-card">
                <div className="beneficio-emoji">🎭</div>
                <h4>Habilidades Sociales</h4>
                <p>Enseñan a manejar situaciones sociales y resolver conflictos</p>
              </div>
              <div className="beneficio-card">
                <div className="beneficio-emoji">🌈</div>
                <h4>Creatividad</h4>
                <p>Estimulan la imaginación y el pensamiento creativo</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="cuentos-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">📚 Cuentos Emocionales Mágicos</div>
            <p>Donde las emociones se convierten en aventuras inolvidables</p>
          </div>
          <div className="footer-tips">
            <span className="tip-emoji">💫</span>
            <span>Consejo: Lee un cuento cada noche para explorar emociones juntos</span>
          </div>
        </div>
      </footer>

      {/* Elementos decorativos mágicos */}
      <div className="magic-elements">
        <div className="floating-book">📖</div>
        <div className="floating-star">⭐</div>
        <div className="floating-heart">💖</div>
      </div>
    </div>
  );
};

export default CuentosEmocionales;