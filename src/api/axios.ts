import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api/v1", // change to your backend URL
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default api;
