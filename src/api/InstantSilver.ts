import api from "@/api/axios";

export interface InstantBuySilverResponse {
  success: boolean;
  message: string;
  data?: {
    transaction_id?: string;
  };
}

export const instantBuySilver = async (amount: number) => {
  const res = await api.post<InstantBuySilverResponse>(
    "/metals/silver/instant-buy",
    { amount }
  );

  return res.data;
};
