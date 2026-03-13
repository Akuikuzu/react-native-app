import axios from "axios";
import { API_BASE_URL } from "../constants/config";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const productAPI = {
  getAll: () => api.get("/products").then((r) => r.data),

  getById: (id) => api.get(`/products/${id}`).then((r) => r.data),

  add: (productDto) => api.post("/products", productDto).then((r) => r.data),

  update: (id, updateDto) =>
    api.put(`/products/${id}`, updateDto).then((r) => r.data),

  remove: (id) => api.delete(`/products/${id}`).then((r) => r.data),
};

export default api;
