import React, { useState, useEffect, useRef } from 'react';
import './AdminProfilesN.css';

const AdminProfilesN = () => {
    const [childrenData, setChildrenData] = useState([
        {
            id: 1,
            name: "Lucas Martínez",
            age: 8,
            gender: "boy",
            birthdate: "2016-03-15",
            avatar: "👦",
            notes: "Le encanta dibujar y jugar fútbol"
        },
        {
            id: 2,
            name: "Sofía García",
            age: 7,
            gender: "girl",
            birthdate: "2017-07-22",
            avatar: "👧",
            notes: "Muy creativa, le gusta bailar y cantar"
        }
    ]);

    const [editingChildId, setEditingChildId] = useState(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        birthdate: '',
        avatar: '👦',
        notes: ''
    });

    const dropdownRef = useRef(null);
    const formSectionRef = useRef(null);

    // Función para volver al perfil de administrador
    // Función para volver al perfil de administrador
    const goToProfile = () => {
        window.location.href = '/profile'; // Cambiado a /profile (coincide con tu ruta en App.jsx)
}   ;

    // Mostrar notificación
    const showNotification = (message, type = 'success') => {
        setNotification({ show: true, message, type });
        setTimeout(() => {
            setNotification({ show: false, message: '', type: 'success' });
        }, 3000);
    };

    // Limpiar formulario
    const clearForm = () => {
        setFormData({
            name: '',
            age: '',
            gender: '',
            birthdate: '',
            avatar: '👦',
            notes: ''
        });
        setEditingChildId(null);
    };

    // Agregar nuevo niño
    const addNewChild = () => {
        clearForm();
        setIsDropdownOpen(false);
        scrollToForm();
    };

    // Desplazar al formulario
    const scrollToForm = () => {
        if (formSectionRef.current) {
            formSectionRef.current.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    };

    // Manejar cambio en los inputs del formulario
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Seleccionar niño del dropdown
    const handleChildSelect = (child) => {
        if (child === 'new') {
            addNewChild();
        } else {
            setFormData({
                name: child.name,
                age: child.age.toString(),
                gender: child.gender,
                birthdate: child.birthdate,
                avatar: child.avatar,
                notes: child.notes
            });
            setEditingChildId(child.id);
            setIsDropdownOpen(false);
            scrollToForm();
        }
    };

    // Eliminar niño
    const deleteChild = () => {
        if (!editingChildId) return;
        
        if (window.confirm('¿Estás seguro de que quieres eliminar este perfil? Esta acción no se puede deshacer.')) {
            setChildrenData(prev => prev.filter(child => child.id !== editingChildId));
            clearForm();
            showNotification('Perfil eliminado correctamente');
        }
    };

    // Manejar envío del formulario
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validaciones básicas
        if (!formData.name || !formData.age || !formData.gender || !formData.birthdate) {
            showNotification('Por favor, completa todos los campos obligatorios', 'error');
            return;
        }

        const childData = {
            name: formData.name,
            age: parseInt(formData.age),
            gender: formData.gender,
            birthdate: formData.birthdate,
            avatar: formData.avatar,
            notes: formData.notes
        };

        if (editingChildId) {
            // Editar niño existente
            setChildrenData(prev => 
                prev.map(child => 
                    child.id === editingChildId 
                        ? { ...child, ...childData }
                        : child
                )
            );
            showNotification('Perfil actualizado correctamente');
        } else {
            // Agregar nuevo niño
            const newChild = {
                id: Date.now(),
                ...childData
            };
            setChildrenData(prev => [...prev, newChild]);
            showNotification('Perfil creado correctamente');
        }

        clearForm();
    };

    // Cerrar dropdown al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Texto del dropdown header
    const getDropdownHeaderText = () => {
        if (editingChildId) {
            const child = childrenData.find(c => c.id === editingChildId);
            return child ? `${child.avatar} ${child.name}` : '👦 Seleccionar niño...';
        }
        return '👦 Seleccionar niño...';
    };

    return (
        <div className="admin-profiles-container">
            {/* Bolitas flotantes */}
            <div className="floating-bubbles">
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
            </div>

            {/* Header */}
            <header className="admin-profiles-header">
                <div className="logo-container">
                    <span className="logo-text">SINTIENDO</span>
                </div>
                <button 
                    onClick={goToProfile} 
                    className="btn-dashboard"
                    style={{ border: 'none', background: 'transparent' }}
                >
                    Volver al Perfil
                </button>
            </header>

            {/* Contenido principal */}
            <div className="admin-profiles-content">
                <div className="admin-profiles-card">
                    <h1 className="page-title">Administrar Perfiles</h1>
                    <p className="page-subtitle">Gestiona los perfiles de los niños</p>

                    {/* Selector de niño */}
                    <div className="child-selector">
                        <div className="selector-label">Selecciona un niño para editar o agrega uno nuevo</div>
                        <div className="child-dropdown" ref={dropdownRef}>
                            <div 
                                className={`dropdown-header ${isDropdownOpen ? 'active' : ''}`}
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <span id="selectedChild">{getDropdownHeaderText()}</span>
                                <span className="dropdown-icon">▼</span>
                            </div>
                            <div className={`dropdown-list ${isDropdownOpen ? 'show' : ''}`}>
                                {childrenData.map(child => (
                                    <div 
                                        key={child.id}
                                        className={`dropdown-item ${editingChildId === child.id ? 'active' : ''}`}
                                        onClick={() => handleChildSelect(child)}
                                    >
                                        <span>{child.avatar}</span> {child.name}
                                    </div>
                                ))}
                                <div 
                                    className="dropdown-item"
                                    data-child="new"
                                    onClick={() => handleChildSelect('new')}
                                >
                                    <span>➕</span> Agregar nuevo niño
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Formulario de niño */}
                    <div className="child-form-section" ref={formSectionRef}>
                        <h2 className="form-title" id="formTitle">
                            {editingChildId ? 'Editar Niño' : 'Agregar Nuevo Niño'}
                        </h2>
                        
                        <form id="childForm" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="childName" className="form-label">Nombre completo *</label>
                                <input
                                    type="text"
                                    id="childName"
                                    name="name"
                                    className="form-input"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="childAge" className="form-label">Edad *</label>
                                    <input
                                        type="number"
                                        id="childAge"
                                        name="age"
                                        className="form-input"
                                        min="3"
                                        max="12"
                                        value={formData.age}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="childGender" className="form-label">Género *</label>
                                    <select
                                        id="childGender"
                                        name="gender"
                                        className="form-select"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Seleccionar...</option>
                                        <option value="boy">Niño</option>
                                        <option value="girl">Niña</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="childBirthdate" className="form-label">Fecha de nacimiento *</label>
                                    <input
                                        type="date"
                                        id="childBirthdate"
                                        name="birthdate"
                                        className="form-input"
                                        value={formData.birthdate}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="childAvatar" className="form-label">Avatar</label>
                                    <select
                                        id="childAvatar"
                                        name="avatar"
                                        className="form-select"
                                        value={formData.avatar}
                                        onChange={handleInputChange}
                                    >
                                        <option value="👦">👦 Niño</option>
                                        <option value="👧">👧 Niña</option>
                                        <option value="🧒">🧒 Niño/a</option>
                                        <option value="👶">👶 Bebé</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="childNotes" className="form-label">Notas adicionales</label>
                                <textarea
                                    id="childNotes"
                                    name="notes"
                                    className="form-textarea"
                                    value={formData.notes}
                                    onChange={handleInputChange}
                                    placeholder="Intereses, hobbies, observaciones..."
                                ></textarea>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary">
                                    {editingChildId ? 'Actualizar Perfil' : 'Crear Perfil'}
                                </button>
                                
                                {editingChildId && (
                                    <button 
                                        type="button" 
                                        className="btn btn-danger" 
                                        id="deleteBtn"
                                        onClick={deleteChild}
                                    >
                                        Eliminar Perfil
                                    </button>
                                )}
                                
                                <button 
                                    type="button" 
                                    className="btn btn-secondary"
                                    onClick={clearForm}
                                >
                                    Limpiar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Notificación */}
            {notification.show && (
                <div className={`notification ${notification.type} show`}>
                    {notification.message}
                </div>
            )}
        </div>
    );
};

export default AdminProfilesN;