// src/services/DrawingService.js
import api from "./api";

const DrawingService = {
  uploadDrawing: async (data) => {
    try {
      const response = await api.post("/media/upload/drawing", data);
      return response.data;
    } catch (error) {
      console.error("Error al guardar dibujo:", error.response?.data || error);
      throw error;
    }
  },

  getDrawingsByEntry: async (entryId) => {
    try {
      const response = await api.get(`/media/drawings/${entryId}`);
      return response.data;
    } catch (error) {
      console.error("Error al cargar dibujos:", error.response?.data || error);
      return { ok: false, data: [] };
    }
  },

  deleteDrawing: async (drawingId) => {
    try {
      const response = await api.delete(`/media/drawing/${drawingId}`);
      return response.data;
    } catch (error) {
      console.error("Error al eliminar dibujo:", error.response?.data || error);
      throw error;
    }
  }
};

export default DrawingService;
