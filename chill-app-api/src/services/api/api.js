import axios from "axios";

// use backend on port 5000
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default api;
