import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const searchEmployees = async (query, skip = 0, limit = 10) => {
  return API.get(`/employees?search=${query}&skip=${skip}&limit=${limit}`);
};