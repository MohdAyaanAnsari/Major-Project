import api from "./axios"

export type MetalType =
  | "gold_24K"
  | "gold_22K"
  | "gold_18K"
  | "silver"
  | "platinum"

export interface MetalBreakdownRequest {
  amount: number
  metalType: MetalType
}

export interface MetalReward {
  isApplied: boolean;
  extraMetalGrams: number;
  bonusValueInRupees: number;
}

export interface MetalBreakdownResponse {
  amountToBePaid: number               // total paid
  gst: number        // e.g. 3
  gstPercent: number            // calculated GST
  metalValue: number           // amount excluding GST
  quantity: number
  reward: MetalReward
}

export const getMetalBreakdown = async (
  payload: MetalBreakdownRequest
): Promise<MetalBreakdownResponse> => {
  const { data } = await api.post(
    "/metals/breakdown",
    payload
  )

  return data.data.breakdown
}
