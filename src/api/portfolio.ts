import api from "./axios";

export const getUserPortfolio = async () => {
  const res = await api.get("/profile/portfolio");
  return res;
};

export const getUserPortfolio2 = async () => {
  const res = await api.get("/profile/portfolio/new");
  return res;
};