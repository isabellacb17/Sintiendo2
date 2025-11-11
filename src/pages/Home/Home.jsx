import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const featuresSectionRef = useRef(null);

  const scrollToFeatures = () => {
    if (featuresSectionRef.current) {
      featuresSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('.header-with-logo');
      if (header) {
        if (window.scrollY > 100) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="home-container">
      {/* Header con solo texto del logo */}
      <header className="header-with-logo">
        <div className="logo-left">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span>SINTIENDO</span>
          </Link>
        </div>
        <div className="auth-buttons-floating">
          <Link to="/login">
            <button className="btn-login">Iniciar Sesión</button>
          </Link>
          <Link to="/register">
            <button className="btn-register">Registrarse</button>
          </Link>
        </div>
      </header>

      {/* Hero Section Fullscreen - TEXTO CENTRADO */}
      <section className="hero-fullscreen">
        <div className="hero-background">
          <img 
            src="https://images.pexels.com/photos/9049736/pexels-photo-9049736.jpeg" 
            alt="Niños expresando emociones" 
            className="hero-bg-image"
          />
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
              <Link to="/register">
                <button className="cta-primary">Comenzar el Viaje</button>
              </Link>
              <button className="cta-secondary" onClick={scrollToFeatures}>Saber Más</button>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <span>Descubre más</span>
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Features Section - ICONOS MORADOS CLAROS */}
      <section className="features-section" ref={featuresSectionRef}>
        <div className="container">
          <div className="section-header">
            <h2>Un Espacio para Cada Emoción</h2>
            <p>Herramientas diseñadas con amor para el desarrollo emocional</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <div className="feature-icon">😊</div>
              </div>
              <h3>Expresión con Emojis</h3>
              <p>Los niños eligen emojis que representen cómo se sienten</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <div className="feature-icon">📖</div>
              </div>
              <h3>Diario del Corazón</h3>
              <p>Espacio privado para escribir sentimientos y experiencias</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <div className="feature-icon">🎨</div>
              </div>
              <h3>Arte Emocional</h3>
              <p>Expresión creativa a través del dibujo de emociones</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <div className="feature-icon-bg"></div>
                <div className="feature-icon">🎤</div>
              </div>
              <h3>Audios del Corazón</h3>
              <p>Grabación de audios para expresar emociones hablando</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - SIN CÍRCULOS DE FONDO */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>El Viaje Emocional con SINTIENDO</h2>
            <p>Un proceso mágico y divertido para descubrir y expresar emociones</p>
          </div>
          
          <div className="creative-steps">
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">1</div>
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
        
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">2</div>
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
            
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">3</div>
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
        
            <div className="step-row">
              <div className="step-visual">
                <div className="step-circle">4</div>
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

      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Lo que Dicen los Profesionales</h2>
            <p>Experiencias reales de psicólogos que usan SINTIENDO</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-item">
              <p className="testimonial-content">
                "SINTIENDO ha transformado mis sesiones de terapia infantil. Los niños se conectan fácilmente con las herramientas y expresan emociones que antes les costaba comunicar."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">M</div>
                <div className="author-info">
                  <h4>María González</h4>
                  <p>Psicóloga Educacional</p>
                </div>
              </div>
            </div>
            
            <div className="testimonial-item">
              <p className="testimonial-content">
                "Como psicóloga infantil, recomiendo SINTIENDO a mis colegas. Es una herramienta excelente para el desarrollo emocional en el contexto escolar."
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
                "Implementé SINTIENDO en mi colegio y los resultados son extraordinarios. Los estudiantes con dificultades emocionales han mostrado mejoras significativas."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">A</div>
                <div className="author-info">
                  <h4>Ana Martínez</h4>
                  <p>Orientadora Escolar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Psychologists - IMAGEN MÁS GRANDE Y ALTA */}
      <section className="for-psychologists">
        <div className="container">
          <div className="section-header">
            <h2>Para Psicólogos y Educadores</h2>
            <p>Herramientas que apoyan el desarrollo emocional en el ámbito escolar</p>
          </div>
          
          <div className="psychologists-content">
            <div className="psychologists-text">
              <h3>Aliados en el Viaje Emocional</h3>
              <p>
                SINTIENDO no solo es para niños. Ofrecemos recursos y guías para que 
                psicólogos y educadores puedan acompañar el proceso de desarrollo emocional 
                de manera informada y efectiva.
              </p>
              
              <div className="psychologists-features">
                <div className="psychologist-feature">
                  <div className="icon">📊</div>
                  <div>
                    <h4>Seguimiento del Progreso</h4>
                    <p>Observa el desarrollo emocional de los estudiantes a lo largo del tiempo</p>
                  </div>
                </div>
                
                <div className="psychologist-feature">
                  <div className="icon">📚</div>
                  <div>
                    <h4>Recursos Profesionales</h4>
                    <p>Guías y actividades para fortalecer la inteligencia emocional en el aula</p>
                  </div>
                </div>
                
                <div className="psychologist-feature">
                  <div className="icon">🔒</div>
                  <div>
                    <h4>Espacio Seguro</h4>
                    <p>Entorno privado y protegido para el trabajo emocional con estudiantes</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="psychologists-visual">
              <img src="https://images.pexels.com/photos/8653717/pexels-photo-8653717.jpeg" alt="Psicóloga trabajando con niño" className="psychologists-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - FONDO BLANCO */}
      <section className="final-cta">
        <div className="container">
          <h2>¿Listo para comenzar esta aventura emocional?</h2>
          <p>Únete a cientos de profesionales que ya están transformando la manera de entender las emociones</p>
          <div className="final-cta-buttons">
            <Link to="/register">
              <button className="final-cta-button primary">
                <span>Registrarse</span>
              </button>
            </Link>
            <Link to="/login">
              <button className="final-cta-button secondary">
                <span>Iniciar Sesión</span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="main-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span>SINTIENDO</span>
            </div>
            <p>Diseñado con 💙 para el corazón de los niños</p>
            <p>© 2025 SINTIENDO. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;