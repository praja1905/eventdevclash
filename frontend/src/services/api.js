import axios from "axios";

const API_URL = "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Founder Rounds API
export const getFounderRounds = async () => {
  const response = await api.get("/founder/rounds");
  return response.data;
};

export const createFundingRound = async (roundData) => {
  const response = await api.post("/founder/rounds", roundData);
  return response.data;
};

export const getInvestments = async () => {
  const response = await api.get("/investor/investments");
  return response.data;
};

export const submitInvestment = async (investmentData) => {
  const response = await api.post("/investor/invest", investmentData);
  return response.data;
};

export default api;