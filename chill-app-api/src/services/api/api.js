import axios from "axios";

// 🔴 For now, hard-code the backend URL
const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

export default api;
