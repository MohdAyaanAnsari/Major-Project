import api from "@/api/axios";

export interface PayoutDetails {
  method: "BANK" | "UPI";
  upi_id?: string;
  account_holder_name: string;
  bank_name?: string;
  account_number?: string;
  ifsc_code?: string;
}
// @/api/bank-details.ts

export interface PayoutResponse {
  success: boolean;
  data: {
    bank: {
      bank_name: string;
      account_holder_name: string;
      account_number: string;
      ifsc_code: string;
    };
    upi: {
      upi_id: string;
    };
  };
}

export const payoutService = {
  getDetails: async (): Promise<PayoutResponse> => {
    const response = await api.get("/wallet/payout-method");
    return response.data;
  },


  // POST (Update) details
  updateDetails: async (data: PayoutDetails) => {
    const response = await api.post("/wallet/payout-method", data);
    return response.data;
  }
};