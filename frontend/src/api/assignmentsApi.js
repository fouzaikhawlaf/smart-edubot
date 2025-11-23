// src/api/assignmentsApi.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7096/api", // ✅ HTTPS + bon port
});

// GET /api/assignments
export const fetchAssignments = async (params = {}) => {
  const res = await api.get("/assignments", { params }); // minuscule OK
  return res.data; // { total, page, pageSize, items }
};

// POST /api/assignments
export const createAssignment = async (payload) => {
  const res = await api.post("/assignments", payload);
  return res.data;
};

// PUT /api/assignments/{id}
export const updateAssignment = async (id, payload) => {
  const res = await api.put(`/assignments/${id}`, { ...payload, id });
  return res.data;
};

// DELETE /api/assignments/{id}
export const deleteAssignment = async (id) => {
  await api.delete(`/assignments/${id}`);
};
