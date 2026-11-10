import api from "./axios"

export type GoldPurity = "24K" | "22K" | "18K"

export interface InstantBuyGoldResponse {
  success: boolean
  message: string
  data?: {
    transaction_id?: string
  }
}

export const instantBuyGold = async (
  amount: number,
  caret: GoldPurity
) => {
  const res = await api.post<InstantBuyGoldResponse>(
    "/gold/instant-buy",
    {
      amount,
      caret,
    }
  )

  return res.data
}
