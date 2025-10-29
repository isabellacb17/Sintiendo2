import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './NinoProfile.css';
import AuthService from '../../services/AuthService';

const NinoProfile = () => {
    const [childData, setChildData] = useState({
        profile: null,
        stats: {
            drawings: 0,
            emotions: 0,
            audios: 0,
            diaries: 0
        },
        emotions: {
            happy: 0,
            sad: 0,
            bored: 0,
            excited: 0
        },
        activities: []
    });
    
    const [avatar, setAvatar] = useState(null);
    const [notification, setNotification] = useState({ show: false, message: '' });
    const [loading, setLoading] = useState(true);
    const avatarInputRef = useRef(null);
    const navigate = useNavigate();

    // Mostrar notificación
    const showNotification = (message) => {
        setNotification({ show: true, message });
        setTimeout(() => {
            setNotification({ show: false, message: '' });
        }, 3000);
    };

    // Función para obtener datos del perfil (usando datos del usuario logueado)
    const getChildProfile = async () => {
        const user = AuthService.getUser();
        console.log('Usuario desde AuthService:', user); // Para debug
        
        if (!user) {
            navigate('/login');
            return null;
        }

        return {
            name: user.name || user.username || 'Usuario',
            age: user.age || 'No especificado',
            avatar: user.avatar || null,
            emotionalProgress: user.emotionalProgress || {
                happy: 0,
                sad: 0,
                bored: 0,
                excited: 0
            }
        };
    };

    // Función para obtener estadísticas (simulada por ahora)
    const getChildStats = async () => {
        // Datos de ejemplo que podrían venir de actividades reales
        return {
            drawings: 0,
            emotions: 0,
            audios: 0,
            diaries: 0
        };
    };

    // Función para obtener actividades (simulada por ahora)
    const getChildActivities = async () => {
        // Array vacío para empezar - se llenará con actividades reales
        return [];
    };

    // Cargar datos del niño
    const loadChildData = async () => {
        try {
            setLoading(true);
            
            const user = AuthService.getUser();
            console.log('Cargando datos para:', user); // Para debug
            
            if (!user) {
                navigate('/login');
                return;
            }

            // Obtener perfil del niño
            const profileData = await getChildProfile();
            
            // Obtener estadísticas
            const statsData = await getChildStats();
            
            // Obtener actividades
            const activitiesData = await getChildActivities();

            setChildData({
                profile: profileData,
                stats: statsData,
                emotions: profileData?.emotionalProgress || {
                    happy: 0,
                    sad: 0,
                    bored: 0,
                    excited: 0
                },
                activities: activitiesData
            });

            // Cargar avatar si existe
            if (profileData?.avatar) {
                setAvatar(profileData.avatar);
            }

        } catch (error) {
            console.error('Error loading child data:', error);
            showNotification('Error al cargar los datos del perfil');
        } finally {
            setLoading(false);
        }
    };

    // Manejar cambio de avatar
    const handleAvatarChange = async (event) => {
        const file = event.target.files[0];
        
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Por favor, selecciona un archivo de imagen válido.');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) {
            alert('La imagen es demasiado grande. Por favor, selecciona una imagen menor a 5MB.');
            return;
        }
        
        try {
            const reader = new FileReader();
            reader.onload = (e) => {
                setAvatar(e.target.result);
                showNotification('¡Avatar actualizado exitosamente!');
            };
            reader.readAsDataURL(file);
            
        } catch (error) {
            console.error('Error updating avatar:', error);
            alert('Error al actualizar el avatar. Por favor, intenta nuevamente.');
        }
    };

    // Trigger para subir avatar
    const triggerAvatarUpload = () => {
        avatarInputRef.current?.click();
    };

    // Obtener clase del icono
    const getIconClass = (type) => {
        const classes = {
            'drawing': 'drawing-activity',
            'emotion': 'emotion-activity',
            'audio': 'audio-activity',
            'diary': 'diary-activity'
        };
        return classes[type] || '';
    };

    // Obtener icono de actividad
    const getActivityIcon = (type) => {
        const icons = {
            'drawing': '🎨',
            'emotion': '😊',
            'audio': '🎤',
            'diary': '📖'
        };
        return icons[type] || '📝';
    };

    // Calcular porcentajes de emociones
    const calculateEmotionPercentages = () => {
        const totalEmotions = Object.values(childData.emotions).reduce((a, b) => a + b, 0);
        
        if (totalEmotions === 0) {
            return {
                happy: 0,
                sad: 0,
                bored: 0,
                excited: 0
            };
        }

        return {
            happy: Math.round((childData.emotions.happy / totalEmotions) * 100),
            sad: Math.round((childData.emotions.sad / totalEmotions) * 100),
            bored: Math.round((childData.emotions.bored / totalEmotions) * 100),
            excited: Math.round((childData.emotions.excited / totalEmotions) * 100)
        };
    };

    // Cargar datos al montar el componente
    useEffect(() => {
        loadChildData();
    }, []);

    const emotionPercentages = calculateEmotionPercentages();
    const user = AuthService.getUser();

    if (loading) {
        return (
            <div className="child-profile-container">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Cargando perfil...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="child-profile-container">
            {/* Burbujas flotantes */}
            <div className="floating-bubbles">
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
            </div>

            {/* Header */}
            <header className="child-header">
                <div className="logo-text">SINTIENDO</div>
                <Link to="/index-nino" className="btn-dashboard">Volver al Dashboard</Link>
            </header>

            {/* Contenido principal */}
            <main className="child-content">
                <div className="child-card">
                    {/* Columna izquierda - Perfil */}
                    <div className="profile-column">
                        <div className="profile-header">
                            <div className="avatar-container">
                                <div className="avatar-wrapper">
                                    {avatar ? (
                                        <img 
                                            src={avatar} 
                                            alt="Avatar del niño" 
                                            className="avatar-image"
                                        />
                                    ) : (
                                        <div className="avatar-icon">👦</div>
                                    )}
                                </div>
                                <div 
                                    className="avatar-upload" 
                                    onClick={triggerAvatarUpload}
                                    title="Cambiar avatar"
                                >
                                    📷
                                </div>
                                <input
                                    ref={avatarInputRef}
                                    type="file"
                                    className="avatar-upload-input"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                />
                            </div>
                            
                            <h1 className="child-name">
                                {childData.profile?.name || user?.name || user?.username || 'Usuario'}
                            </h1>
                            <div className="child-age">
                                {childData.profile?.age ? `${childData.profile.age} años` : 'Edad no especificada'}
                            </div>
                            <div className="status-badge">
                                <div className="status-dot"></div>
                                Activo ahora
                            </div>
                        </div>

                        {/* Estadísticas de actividades */}
                        <div className="activities-stats">
                            <h3 className="section-title">Estadísticas de Actividades</h3>
                            <div className="stats-grid">
                                <div className="stat-card drawings-stat">
                                    <div className="stat-icon">🎨</div>
                                    <div className="stat-number">{childData.stats.drawings}</div>
                                    <div className="stat-label">Dibujos</div>
                                </div>
                                <div className="stat-card emotions-stat">
                                    <div className="stat-icon">😊</div>
                                    <div className="stat-number">{childData.stats.emotions}</div>
                                    <div className="stat-label">Emociones</div>
                                </div>
                                <div className="stat-card audios-stat">
                                    <div className="stat-icon">🎤</div>
                                    <div className="stat-number">{childData.stats.audios}</div>
                                    <div className="stat-label">Audios</div>
                                </div>
                                <div className="stat-card diaries-stat">
                                    <div className="stat-icon">📖</div>
                                    <div className="stat-number">{childData.stats.diaries}</div>
                                    <div className="stat-label">Diarios</div>
                                </div>
                            </div>
                        </div>

                        {/* Progreso emocional */}
                        <div className="emotional-progress">
                            <h3 className="section-title">Progreso Emocional</h3>
                            <div className="progress-item">
                                <div className="progress-header">
                                    <div className="emotion-icon happy-icon">😊</div>
                                    <div className="progress-label">
                                        <span>Alegre</span>
                                        <span>{emotionPercentages.happy}%</span>
                                    </div>
                                </div>
                                <div className="progress-bar">
                                    <div 
                                        className="progress-fill happy-progress" 
                                        style={{ width: `${emotionPercentages.happy}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="progress-item">
                                <div className="progress-header">
                                    <div className="emotion-icon sad-icon">😢</div>
                                    <div className="progress-label">
                                        <span>Triste</span>
                                        <span>{emotionPercentages.sad}%</span>
                                    </div>
                                </div>
                                <div className="progress-bar">
                                    <div 
                                        className="progress-fill sad-progress" 
                                        style={{ width: `${emotionPercentages.sad}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="progress-item">
                                <div className="progress-header">
                                    <div className="emotion-icon bored-icon">😴</div>
                                    <div className="progress-label">
                                        <span>Aburrido</span>
                                        <span>{emotionPercentages.bored}%</span>
                                    </div>
                                </div>
                                <div className="progress-bar">
                                    <div 
                                        className="progress-fill bored-progress" 
                                        style={{ width: `${emotionPercentages.bored}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="progress-item">
                                <div className="progress-header">
                                    <div className="emotion-icon excited-icon">🎉</div>
                                    <div className="progress-label">
                                        <span>Emocionado</span>
                                        <span>{emotionPercentages.excited}%</span>
                                    </div>
                                </div>
                                <div className="progress-bar">
                                    <div 
                                        className="progress-fill excited-progress" 
                                        style={{ width: `${emotionPercentages.excited}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Columna derecha - Actividades recientes */}
                    <div className="activities-column">
                        <div className="activities-header">
                            <h2>Actividades Recientes</h2>
                            <div className="activities-subtitle">
                                Últimas actividades realizadas
                            </div>
                        </div>

                        <div className="recent-activities">
                            {childData.activities.length === 0 ? (
                                <div className="empty-activities">
                                    Aún no hay actividades registradas. ¡Comienza a explorar las actividades!
                                </div>
                            ) : (
                                childData.activities.map((activity, index) => (
                                    <div key={activity.id || index} className="activity-card">
                                        <div className="activity-header">
                                            <div className={`activity-icon ${getIconClass(activity.type)}`}>
                                                {getActivityIcon(activity.type)}
                                            </div>
                                            <div className="activity-info">
                                                <div className="activity-title">{activity.title}</div>
                                                <div className="activity-date">
                                                    {new Date(activity.createdAt).toLocaleDateString('es-ES', {
                                                        day: 'numeric',
                                                        month: 'long',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="activity-preview">{activity.description || activity.preview}</div>
                                        <div className="activity-tags">
                                            {activity.tags?.map((tag, tagIndex) => (
                                                <span key={tagIndex} className="activity-tag">{tag}</span>
                                            ))}
                                            {activity.emotion && (
                                                <span className="activity-tag">{activity.emotion}</span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Notificación */}
            <div className={`notification ${notification.show ? 'show' : ''}`}>
                {notification.message}
            </div>
        </div>
    );
};

export default NinoProfile;