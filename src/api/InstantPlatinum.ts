import api from "@/api/axios";

export interface InstantBuyPlatinumResponse {
  success: boolean;
  message: string;
  data?: {
    transaction_id?: string;
  };
}

export const instantBuyPlatinum = async (amount: number) => {
  const res = await api.post<InstantBuyPlatinumResponse>(
    "/metals/platinum/instant-buy",
    { amount }
  );

  return res.data;
};
