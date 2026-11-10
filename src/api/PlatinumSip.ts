import api from "./axios";

export type SipStatus = "ACTIVE" | "PAUSED" | "STOPPED";
export type SipType = "DAILY" | "WEEKLY" | "MONTHLY";

export interface SipItem {
  sip_id: number;
  sip_type: SipType;
  amount_per_cycle: number;
  start_date: string;
  next_run_date: string;
  end_date: string | null;
  total_platinum_grams: number;
  current_streak: number;
  status: SipStatus;
  created_at: string;
}

// Create SIP
export const createPlatinumSip = (sip_type: SipType, amount_per_cycle: number) => {
  return api.post("/metals/platinum/sip/create", {
    sip_type,
    amount_per_cycle,
  });
};

// Pause SIP
export const pausePlatinumSip = (sip_id: number) => {
  return api.post("/metals/platinum/sip/pause", { sip_id });
};

// Resume SIP
export const resumePlatinumSip = (sip_id: number) => {
  return api.post("/metals/platinum/sip/resume", { sip_id });
};

// Stop SIP
export const stopPlatinumSip = (sip_id: number) => {
  return api.post("/metals/platinum/sip/stop", { sip_id });
};

// Fetch My SIPs
export const getMyPlatinumSips = (status?: SipStatus) => {
  return api.get("/metals/platinum/sip/my", {
    params: status ? { status } : {},
  });
};
