import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import ImagenHome from '../../assets/ImagenHome.png';
import Logo from '../../assets/Logo.png';
import Emoji from '../../assets/corazon.png';
import Diario from '../../assets/diario.png';
import Pincel from '../../assets/pincel.png';

function Home() {
  return (
    <div className="home-container">
      {/* Header con solo texto del logo (sin imagen) */}
      <header className="header-with-logo">
        <div className="logo-left">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span>SINTIENDO</span>
          </Link>
        </div>
        <div className="auth-buttons-floating">
          <Link to= "/login">
            <button className="btn-login">Iniciar Sesión</button>
          </Link>
          
          <Link to="/registro">
            <button className="btn-register">Registrarse</button>
          </Link>
        </div>
      </header>

      {/* Hero Section Fullscreen */}
      <section className="hero-fullscreen">
        <div className="hero-background">
          <img 
            src={ImagenHome} 
            alt="Niños expresando emociones" 
            className="hero-bg-image"
          />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text-content">
            <h1 className="hero-title">
              <span className="title-sub">Donde cada emoción cuenta</span>
            </h1>
            
            <p className="hero-description">
              Una experiencia digital diseñada para que los niños exploren, 
              comprendan y expresen sus emociones en un espacio seguro y mágico.
            </p>
            
            <div className="hero-cta">
              <Link to="/registro">
                <button className="cta-primary">Comenzar el Viaje</button>
              </Link>
              <button className="cta-secondary">Saber Más</button>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <span>Descubre más</span>
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Features Section - 4 EN LÍNEA Y MÁS PEQUEÑOS */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Un Espacio para Cada Emoción</h2>
            <p>Herramientas diseñadas con amor para el desarrollo emocional</p>
          </div>
          
          <div className="features-grid">
            {/* Característica 1: Emociones con Emojis */}
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <img src={Emoji} alt="Emojis de emociones" className="feature-icon" />
              </div>
              <h3>Expresión con Emojis</h3>
              <p>Los niños eligen emojis que representen cómo se sienten</p>
            </div>
            
            {/* Característica 2: Diario Emocional */}
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <img src={Diario} alt="Diario emocional" className="feature-icon" />
              </div>
              <h3>Diario del Corazón</h3>
              <p>Espacio privado para escribir sentimientos y experiencias</p>
            </div>
            
            {/* Característica 3: Dibujo Emocional */}
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <img src={Pincel} alt="Dibujo emocional" className="feature-icon" />
              </div>
              <h3>Arte Emocional</h3>
              <p>Expresión creativa a través del dibujo de emociones</p>
            </div>
            
            {/* Característica 4: Grabación de Audio */}
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <div className="feature-icon" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: 'white'
                }}>
                  🎤
                </div>
              </div>
              <h3>Audios del Corazón</h3>
              <p>Grabación de audios para expresar emociones hablando</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nueva Sección: Cómo Funciona - DISEÑO MEJORADO */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>El Viaje Emocional con SINTIENDO</h2>
            <p>Un proceso mágico y divertido para descubrir y expresar emociones</p>
          </div>
          
          {/* Elementos decorativos flotantes */}
          <div className="floating-element emoji-1">😊</div>
          <div className="floating-element emoji-2">🎨</div>
          <div className="floating-element emoji-3">📝</div>
          
          <div className="creative-steps">
            {/* Paso 1 */}
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">1</div>
                <div className="step-orb"></div>
                <div className="step-orb"></div>
              </div>
              <div className="step-content">
                <span className="step-icon">🎭</span>
                <h3>Reconoce lo que Sientes</h3>
                <p>El niño identifica sus emociones a través de emojis divertidos e intuitivos. 
                Una interfaz colorida y amigable que hace que reconocer sentimientos sea como un juego.</p>
                <div className="step-features">
                  <span className="step-feature-tag">Emojis Expresivos</span>
                  <span className="step-feature-tag">Interfaz Infantil</span>
                  <span className="step-feature-tag">Guía Emocional</span>
                </div>
              </div>
            </div>
            
            {/* Paso 2 */}
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">2</div>
                <div className="step-orb"></div>
                <div className="step-orb"></div>
              </div>
              <div className="step-content">
                <span className="step-icon">🎨</span>
                <h3>Elige tu Forma de Expresión</h3>
                <p>Selecciona entre múltiples formas creativas para expresar emociones: escribir en el diario, 
                dibujar libremente o grabar un audio. Cada niño encuentra su medio favorito.</p>
                <div className="step-features">
                  <span className="step-feature-tag">Diario Digital</span>
                  <span className="step-feature-tag">Arte Libre</span>
                  <span className="step-feature-tag">Grabación de Audio</span>
                </div>
              </div>
            </div>
            
            {/* Paso 3 */}
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">3</div>
                <div className="step-orb"></div>
                <div className="step-orb"></div>
              </div>
              <div className="step-content">
                <span className="step-icon">📚</span>
                <h3>Guarda y Reflexiona</h3>
                <p>Todas las expresiones se guardan de forma segura en la "Galería del Corazón". 
                Los niños pueden revisar sus creaciones y ver su progreso emocional a lo largo del tiempo.</p>
                <div className="step-features">
                  <span className="step-feature-tag">Galería Personal</span>
                  <span className="step-feature-tag">Reflexión Guiada</span>
                  <span className="step-feature-tag">Memoria Emocional</span>
                </div>
              </div>
            </div>
            
            {/* Paso 4 */}
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">4</div>
                <div className="step-orb"></div>
                <div className="step-orb"></div>
              </div>
              <div className="step-content">
                <span className="step-icon">🌟</span>
                <h3>Celebra y Aprende</h3>
                <p>Reconocimientos positivos y recompensas virtuales motivan el continuo desarrollo emocional. 
                Los niños aprenden que todas las emociones son válidas e importantes.</p>
                <div className="step-features">
                  <span className="step-feature-tag">Logros</span>
                  <span className="step-feature-tag">Recompensas</span>
                  <span className="step-feature-tag">Auto-descubrimiento</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nueva Sección: Beneficios */}
      <section className="benefits-section">
        <div className="container">
          <div className="section-header">
            <h2>Beneficios para los Niños</h2>
            <p>Desarrollo integral a través de la expresión emocional</p>
          </div>
          
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">💬</div>
              <h3>Comunicación Asertiva</h3>
              <p>Aprenden a expresar sus sentimientos de manera clara y respetuosa</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">🧠</div>
              <h3>Autoconocimiento</h3>
              <p>Desarrollan mayor conciencia de sus propias emociones y reacciones</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">❤️</div>
              <h3>Autoestima</h3>
              <p>Fortalece la confianza en sí mismos al validar sus emociones</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">🤝</div>
              <h3>Empatía</h3>
              <p>Comprenden mejor las emociones de los demás</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nueva Sección: Testimonios */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Lo que Dicen las Familias</h2>
            <p>Experiencias reales de quienes usan SINTIENDO</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-item">
              <p className="testimonial-content">
                "Mi hija de 7 años ahora puede explicarme cómo se siente sin frustrarse. SINTIENDO le dio las herramientas para expresar sus emociones."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">M</div>
                <div className="author-info">
                  <h4>María González</h4>
                  <p>Madre de Sofia, 7 años</p>
                </div>
              </div>
            </div>
            
            <div className="testimonial-item">
              <p className="testimonial-content">
                "Como psicóloga infantil, recomiendo SINTIENDO a mis pacientes. Es una herramienta excelente para el desarrollo emocional."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">C</div>
                <div className="author-info">
                  <h4>Dra. Carla Rodríguez</h4>
                  <p>Psicóloga Infantil</p>
                </div>
              </div>
            </div>
            
            <div className="testimonial-item">
              <p className="testimonial-content">
                "Mi hijo con autismo encontró en SINTIENDO una forma de comunicar lo que siente cuando las palabras no son suficientes."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">A</div>
                <div className="author-info">
                  <h4>Ana Martínez</h4>
                  <p>Madre de Diego, 8 años</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nueva Sección: Para Padres */}
      <section className="for-parents">
        <div className="container">
          <div className="section-header">
            <h2>Para Padres y Educadores</h2>
            <p>Herramientas que apoyan el desarrollo emocional</p>
          </div>
          
          <div className="parents-content">
            <div className="parents-text">
              <h3>Compañeros en el Viaje Emocional</h3>
              <p>
                SINTIENDO no solo es para niños. Ofrecemos recursos y guías para que 
                padres y educadores puedan acompañar el proceso de desarrollo emocional 
                de manera informada y amorosa.
              </p>
              
              <div className="parents-features">
                <div className="parent-feature">
                  <div className="icon">📊</div>
                  <div>
                    <h4>Seguimiento del Progreso</h4>
                    <p>Observa el desarrollo emocional de tu hijo a lo largo del tiempo</p>
                  </div>
                </div>
                
                <div className="parent-feature">
                  <div className="icon">📚</div>
                  <div>
                    <h4>Recursos Educativos</h4>
                    <p>Guías y actividades para fortalecer la inteligencia emocional</p>
                  </div>
                </div>
                
                <div className="parent-feature">
                  <div className="icon">🔒</div>
                  <div>
                    <h4>Espacio Seguro</h4>
                    <p>Entorno privado y protegido para toda la familia</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="parents-visual">
              <div className="visual-placeholder">
                Panel de Control para Padres
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <h2>¿Listo para comenzar esta aventura emocional?</h2>
          <p>Únete a miles de familias que ya están transformando la manera de entender las emociones</p>
          <div className="final-cta-buttons">
            <Link to="/registro">
              <button className="final-cta-button primary">
                <span>Registrarse Gratis</span>
              </button>
            </Link>
            <button className="final-cta-button secondary">
              <span>Iniciar Sesión</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="main-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span>SINTIENDO</span>
            </div>
            <p>Diseñado con 💙 para el corazón de los niños</p>
            <p>© 2024 SINTIENDO. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;