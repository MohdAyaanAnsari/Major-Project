import api from "./axios"

/* ===================== TYPES ===================== */

export type SipStatus = "ACTIVE" | "PAUSED" | "STOPPED"
export type SipType = "DAILY" | "WEEKLY" | "MONTHLY"
export type GoldPurity = "24K" | "22K" | "18K"

export interface GoldSipItem {
  sip_id: number
  sip_type: SipType
  amount_per_cycle: number
  caret: GoldPurity
  start_date: string
  next_run_date: string
  end_date: string | null
  total_gold_grams: number
  current_streak: number
  status: SipStatus
  created_at: string
}


export interface SipApiResponse {
  success: boolean;
  count: Record<string, Record<SipType, number>>;
  data: {
    gold24k: Record<SipType, GoldSipItem[]>;
    gold22k: Record<SipType, GoldSipItem[]>;
    gold18k: Record<SipType, GoldSipItem[]>;
  };
}

/* ===================== API CALLS ===================== */

// Create Gold SIP
export const createGoldSip = (
  sip_type: SipType,
  amount_per_cycle: number,
  caret: GoldPurity
) => {
  return api.post("/gold/sip/create", {
    sip_type,
    amount_per_cycle,
    caret,
  })
}

// Pause SIP
export const pauseGoldSip = (sip_id: number) => {
  return api.post("/gold/sip/pause", { sip_id })
}

// Resume SIP
export const resumeGoldSip = (sip_id: number) => {
  return api.post("/gold/sip/resume", { sip_id })
}

// Stop SIP
export const stopGoldSip = (sip_id: number) => {
  return api.post("/gold/sip/stop", { sip_id })
}

// Updated response structure interface

// Update the function signature
export const getMyGoldSips = (status?: SipStatus) => {
  return api.get<SipApiResponse>("/gold/sip/my", {
    params: status ? { status } : {},
  });
};
