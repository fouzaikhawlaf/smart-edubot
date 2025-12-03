import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7096/api/auth",
});

// POST /api/auth/login
export const login = async (payload) => {
  const res = await api.post("/login", payload);
  return res.data; // { id, fullName, email, role }
};

// POST /api/auth/register
export const registerUser = async (payload) => {
  const res = await api.post("/register", payload);
  return res.data;
};
