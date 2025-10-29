import api from "./api";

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

// 📘 OBTENER TODAS LAS ENTRADAS → GET /diary/entries
export const getEntries = (params = {}) =>
  handleResponse(api.get("/diary/entries", { params }));

// 📗 OBTENER UNA ENTRADA POR ID → GET /diary/entries/{entry_id}
export const getEntryById = (entry_id) =>
  handleResponse(api.get(`/diary/entries/${entry_id}`));

// 📆 OBTENER POR FECHA → GET /diary/entries/date/{entry_date}
export const getEntryByDate = (entry_date) =>
  handleResponse(api.get(`/diary/entries/date/${entry_date}`));

// ✍️ CREAR NUEVA ENTRADA → POST /diary/entries
export const createEntry = (payload) =>
  handleResponse(api.post("/diary/entries", payload));

// 🛠️ ACTUALIZAR ENTRADA → PUT /diary/entries/{entry_id}
export const updateEntry = (entry_id, payload) =>
  handleResponse(api.put(`/diary/entries/${entry_id}`, payload));

// ❌ ELIMINAR ENTRADA → DELETE /diary/entries/{entry_id}
export const deleteEntry = (entry_id) =>
  handleResponse(api.delete(`/diary/entries/${entry_id}`));

// 💖 AÑADIR EMOCIÓN → POST /diary/entries/{entry_id}/emotions
export const addEmotion = (entry_id, payload) =>
  handleResponse(api.post(`/diary/entries/${entry_id}/emotions`, payload));

// 🧠 ACTUALIZAR EMOCIÓN → PUT /diary/emotions/{emotion_id}
export const updateEmotion = (emotion_id, payload) =>
  handleResponse(api.put(`/diary/emotions/${emotion_id}`, payload));

// 💔 ELIMINAR EMOCIÓN → DELETE /diary/emotions/{emotion_id}
export const deleteEmotion = (emotion_id) =>
  handleResponse(api.delete(`/diary/emotions/${emotion_id}`));

// 📊 RESUMEN DE EMOCIONES → GET /diary/emotion-summary?start_date=...&end_date=...
export const getEmotionSummary = (start_date, end_date) =>
  handleResponse(
    api.get("/diary/emotion-summary", { params: { start_date, end_date } })
  );

// 🕒 EMOCIONES RECIENTES → GET /diary/recent-emotions?limit=10
export const getRecentEmotions = (limit = 10) =>
  handleResponse(api.get("/diary/recent-emotions", { params: { limit } }));

export default {
  getEntries,
  getEntryById,
  getEntryByDate,
  createEntry,
  updateEntry,
  deleteEntry,
  addEmotion,
  updateEmotion,
  deleteEmotion,
  getEmotionSummary,
  getRecentEmotions,
};
