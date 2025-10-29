import api from "./api";

//
// --- Helper genérico para manejar respuestas ---
//
const handleResponse = async (promise) => {
  try {
    const res = await promise;
    return { ok: true, data: res.data, status: res.status };
  } catch (err) {
    const res = err.response;
    const message =
      res?.data?.detail || res?.data?.message || err.message || "Network error";
    return { ok: false, status: res?.status, message, errors: res?.data };
  }
};

//
// --- API CALLS AUTH ---
//

// AUTH: POST /auth/login
const loginUser = (credentials) =>
  handleResponse(api.post("/auth/login", credentials));

// AUTH: POST /auth/signup
const registerUser = (payload) =>
  handleResponse(api.post("/auth/signup", payload));


//
// --- TOKEN & USER MANAGER ---
//

const setToken = (token) => sessionStorage.setItem("token", token);
const getToken = () => sessionStorage.getItem("token");
const removeToken = () => sessionStorage.removeItem("token");

const setUser = (userObj) =>
  sessionStorage.setItem("user", JSON.stringify(userObj));

const getUser = () => {
  const u = sessionStorage.getItem("user");
  return u ? JSON.parse(u) : null;
};

const removeUser = () => sessionStorage.removeItem("user");

const isAuthenticated = () => Boolean(getToken());

// AGREGAR ESTE MÉTODO logout
const logout = () => {
  removeToken();
  removeUser();
  // Opcional: redirigir al login
  window.location.href = '/login';
};


//
// --- EXPORT ORGANIZADO ---
//

const AuthService = {
  loginUser,
  registerUser,
  setToken,
  getToken,
  removeToken,
  isAuthenticated,
  setUser,
  getUser,
  removeUser,
  logout, // ← AGREGAR ESTA LÍNEA
};

export default AuthService;