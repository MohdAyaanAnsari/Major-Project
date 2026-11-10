import api from "./axios";

export const getAdminUpi = async () => {
  const res = await api.get("/transactions");
  return res.data;
};