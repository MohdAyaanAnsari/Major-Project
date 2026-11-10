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
  total_silver_grams: number;
  current_streak: number;
  status: SipStatus;
  created_at: string;
}

// Create SIP
export const createSilverSip = (sip_type: SipType, amount_per_cycle: number) => {
  return api.post("/metals/silver/sip/create", {
    sip_type,
    amount_per_cycle,
  });
};

// Pause SIP
export const pauseSilverSip = (sip_id: number) => {
  return api.post("/metals/silver/sip/pause", { sip_id });
};

// Resume SIP
export const resumeSilverSip = (sip_id: number) => {
  return api.post("/metals/silver/sip/resume", { sip_id });
};

// Stop SIP
export const stopSilverSip = (sip_id: number) => {
  return api.post("/metals/silver/sip/stop", { sip_id });
};

// Fetch My SIPs
export const getMySilverSips = (status?: SipStatus) => {
  return api.get("/metals/silver/sip/my", {
    params: status ? { status } : {},
  });
};
