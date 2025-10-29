import React, { useState, useEffect } from 'react';
import './AdminProfilesN.css';

const AdminProfilesN = ({ onNavigate }) => {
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'boy',
    birthdate: '',
    avatar: '👦',
    notes: ''
  });

  // Establecer fecha máxima y mínima para fecha de nacimiento
  useEffect(() => {
    const today = new Date();
    const maxDate = new Date(today.getFullYear() - 3, today.getMonth(), today.getDate());
    const minDate = new Date(today.getFullYear() - 12, today.getMonth(), today.getDate());
    
    // Estos valores se usarían para validar en el formulario
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  const clearForm = () => {
    setFormData({
      name: '',
      age: '',
      gender: 'boy',
      birthdate: '',
      avatar: '👦',
      notes: ''
    });
    setEditingChildId(null);
  };

  const addNewChild = () => {
    clearForm();
    setDropdownOpen(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!formData.name || !formData.age || !formData.gender || !formData.birthdate) {
      showNotification('Por favor, completa todos los campos obligatorios', 'error');
      return;
    }
    
    if (editingChildId) {
      // Editar niño existente
      setChildrenData(prev => prev.map(child => 
        child.id === editingChildId 
          ? { ...child, ...formData, age: parseInt(formData.age) }
          : child
      ));
      showNotification('Perfil actualizado correctamente');
    } else {
      // Agregar nuevo niño
      const newChild = {
        id: Date.now(),
        ...formData,
        age: parseInt(formData.age)
      };
      setChildrenData(prev => [...prev, newChild]);
      showNotification('Perfil creado correctamente');
    }
    
    clearForm();
  };

  const deleteChild = () => {
    if (!editingChildId) return;
    
    if (window.confirm('¿Estás seguro de que quieres eliminar este perfil? Esta acción no se puede deshacer.')) {
      setChildrenData(prev => prev.filter(child => child.id !== editingChildId));
      clearForm();
      showNotification('Perfil eliminado correctamente');
    }
  };

  const editChild = (child) => {
    setFormData({
      name: child.name,
      age: child.age.toString(),
      gender: child.gender,
      birthdate: child.birthdate,
      avatar: child.avatar,
      notes: child.notes
    });
    setEditingChildId(child.id);
    setDropdownOpen(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const goToDashboard = () => {
    onNavigate('dashboard');
  };

  const selectedChild = childrenData.find(child => child.id === editingChildId);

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
        <div className="logo-text">SINTIENDO</div>
        <button className="btn-dashboard" onClick={goToDashboard}>
          ← Volver al Dashboard
        </button>
      </header>

      {/* Contenido principal */}
      <main className="admin-profiles-content">
        <div className="admin-profiles-card">
          <h1 className="page-title">Gestión de Perfiles Infantiles</h1>
          <p className="page-subtitle">Administra los perfiles de los niños</p>
          
          {/* Selector de niño */}
          <div className="child-selector">
            <div className="selector-label">Selecciona un niño para editar:</div>
            <div className="child-dropdown">
              <div 
                className={`dropdown-header ${dropdownOpen ? 'active' : ''}`}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span id="selectedChild">
                  {selectedChild ? `${selectedChild.avatar} ${selectedChild.name}` : '👦 Seleccionar niño...'}
                </span>
                <span className="dropdown-icon">▼</span>
              </div>
              {dropdownOpen && (
                <div className="dropdown-list show">
                  {childrenData.map(child => (
                    <div
                      key={child.id}
                      className={`dropdown-item ${editingChildId === child.id ? 'active' : ''}`}
                      onClick={() => editChild(child)}
                    >
                      <span>{child.avatar}</span> {child.name}
                    </div>
                  ))}
                  <div 
                    className="dropdown-item"
                    data-child="new"
                    onClick={addNewChild}
                  >
                    <span>➕</span> Agregar nuevo niño
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Formulario de niño */}
          <div className="child-form-section" id="childFormSection">
            <h2 className="form-title" id="formTitle">
              {editingChildId ? 'Editar Niño' : 'Agregar Nuevo Niño'}
            </h2>
            
            <form id="childForm" onSubmit={handleFormSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="childName">Nombre completo *</label>
                  <input
                    type="text"
                    id="childName"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="childAge">Edad *</label>
                  <input
                    type="number"
                    id="childAge"
                    className="form-input"
                    min="3"
                    max="12"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="childGender">Género *</label>
                  <select
                    id="childGender"
                    className="form-select"
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    required
                  >
                    <option value="boy">Niño</option>
                    <option value="girl">Niña</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="childBirthdate">Fecha de nacimiento *</label>
                  <input
                    type="date"
                    id="childBirthdate"
                    className="form-input"
                    value={formData.birthdate}
                    onChange={(e) => handleInputChange('birthdate', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="childAvatar">Avatar</label>
                <select
                  id="childAvatar"
                  className="form-select"
                  value={formData.avatar}
                  onChange={(e) => handleInputChange('avatar', e.target.value)}
                >
                  <option value="👦">👦 Niño</option>
                  <option value="👧">👧 Niña</option>
                  <option value="🧒">🧒 Niño/a</option>
                  <option value="😊">😊 Feliz</option>
                  <option value="🌟">🌟 Estrella</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="childNotes">Notas y observaciones</label>
                <textarea
                  id="childNotes"
                  className="form-textarea"
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Información adicional sobre el niño..."
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingChildId ? '💾 Actualizar Perfil' : '➕ Agregar Niño'}
                </button>
                
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={clearForm}
                >
                  🗑️ Limpiar
                </button>
                
                {editingChildId && (
                  <button 
                    type="button" 
                    className="btn btn-danger"
                    onClick={deleteChild}
                    id="deleteBtn"
                  >
                    🗑️ Eliminar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </main>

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