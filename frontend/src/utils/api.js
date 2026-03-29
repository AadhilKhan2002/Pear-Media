import axios from "axios";

const API = "http://localhost:5000/api";

export const enhancePrompt = (prompt) =>
  axios.post(`${API}/enhance`, { prompt });

export const generateImage = (prompt) =>
  axios.post(`${API}/generate-image`, { prompt });

export const analyzeImage = (base64) =>
  axios.post(`${API}/analyze`, { base64 });