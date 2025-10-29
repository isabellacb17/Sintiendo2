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

// 📌 Añadir emoción a una entrada existente
export const addEmotionToEntry = (entryId, emotionData) =>
  handleResponse(api.post(`/emotions/${entryId}`, emotionData));

// 📌 Obtener emociones recientes
export const getRecentEmotions = (limit = 20) =>
  handleResponse(api.get(`/emotions/recent?limit=${limit}`));

// 📌 Eliminar emoción
export const deleteEmotion = (emotionId) =>
  handleResponse(api.delete(`/emotions/${emotionId}`));

// 📌 Obtener resumen de emociones (por fecha)
export const getEmotionSummary = (startDate, endDate) =>
  handleResponse(
    api.get(`/emotions/summary?start_date=${startDate}&end_date=${endDate}`)
  );

export default {
  addEmotionToEntry,
  getRecentEmotions,
  deleteEmotion,
  getEmotionSummary,
};
