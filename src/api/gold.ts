import api from "./axios";

export const getMetalPrice = async () => {
  const res = await api.get("/metals/price");
  return res.data;
};


