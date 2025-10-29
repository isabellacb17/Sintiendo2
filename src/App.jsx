import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home/Home';
import AdminProfile from './pages/AdminProfile/AdminProfile';
import AdminProfilesN from './pages/KidsProfile/AdminProfilesN';
import Reportes from './pages/Reports/reportes';
import Estadisticas from './pages/Estadisticas/Estadisticas';
import Historial from './pages/Historial/Historial'; // IMPORTAR EL COMPONENTE HISTORIAL
import DiarioMagico from './pages/Diary/DiarioMagico';
import ArteEmociones from './pages/Drawings/ArteEmociones';
import MundoEmojis from './pages/Emojis/MundoEmojis';
import EstudioGrabacion from './pages/Recordings/EstudioGrabacion';
import IndexNino from './pages/IndexKids/IndexNino';
import NinoProfile from './pages/NinoProfile/NinoProfile';
import AuthService from './services/AuthService';
import './styles/App.css';

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
  const token = AuthService.getToken();
  return token ? children : <Navigate to="/login" />;
};

// Componente para rutas solo para adultos
const AdminRoute = ({ children }) => {
  const token = AuthService.getToken();
  const user = AuthService.getUser();
  
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  // Solo adultos pueden acceder
  if (user && user.role === 'adulto') {
    return children;
  } else {
    // Si no es adulto, redirigir al IndexNino
    return <Navigate to="/index-nino" />;
  }
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          
          {/* Rutas protegidas solo para adultos (administradores) */}
          <Route path='/profile' element={
            <AdminRoute>
              <AdminProfile />
            </AdminRoute>
          } />
          <Route path='/profilen' element={
            <AdminRoute>
              <AdminProfilesN />
            </AdminRoute>
          } />
          <Route path='/reports' element={
            <AdminRoute>
              <Reportes />
            </AdminRoute>
          } />
          <Route path='/stats' element={
            <AdminRoute>
              <Estadisticas />
            </AdminRoute>
          } />
          <Route path='/historial' element={
            <AdminRoute>
              <Historial />
            </AdminRoute>
          } />
          
          {/* Rutas protegidas para niños/adolescentes */}
          <Route path="/index-nino" element={
            <ProtectedRoute>
              <IndexNino />
            </ProtectedRoute>
          } />
          
          {/* RUTA CORREGIDA: Perfil del niño */}
          <Route path="/perfil-nino" element={
            <ProtectedRoute>
              <NinoProfile />
            </ProtectedRoute>
          } />
          
          {/* Rutas de actividades protegidas para todos los usuarios autenticados */}
          <Route path='/diary' element={
            <ProtectedRoute>
              <DiarioMagico />
            </ProtectedRoute>
          } />
          <Route path='/recordings' element={
            <ProtectedRoute>
              <EstudioGrabacion />
            </ProtectedRoute>
          } />
          <Route path='/drawings' element={
            <ProtectedRoute>
              <ArteEmociones />
            </ProtectedRoute>
          } />
          <Route path='/emojis' element={
            <ProtectedRoute>
              <MundoEmojis />
            </ProtectedRoute>
          } />
          
          {/* Redirecciones para mantener compatibilidad */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <IndexNino />
            </ProtectedRoute>
          } />
          
          {/* Ruta por defecto para páginas no encontradas */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;