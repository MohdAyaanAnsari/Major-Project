import api from "./axios";

interface SupportPayload {
  category: "UPI" | "WALLET" | "REFUND" | "ACCOUNT" | "IDENTITY" | "OTHER";
  message: string;
}

export const createSupportTicket = async (payload: SupportPayload) => {
  try {
    const res = await api.post("/supports", payload);
    return res.data;
  } catch (error: any) {
    console.error("Support Ticket Error:", error.response || error.message);
    throw error;
  }
};
