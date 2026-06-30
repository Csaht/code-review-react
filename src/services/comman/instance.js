import axios from "axios";
import { API_CONFIG } from "../config";

export const api = axios.create({
  baseURL: `${API_CONFIG.baseUrl}/`,
  timeout: API_CONFIG.timeout,
  headers: {
    "Content-Type": "application/json",
  },
});