import api from "./axios";

export interface NotificationSettingsAPI {
  push_enabled: number;
  email_enabled: number;
  gold_enabled: number;
  reward_enabled: number;
  transaction_enabled: number;
}

// Interface for Inbox and Transaction items
export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  created_at: string;
  type?: string; // e.g., 'promo', 'alert'
}

// --- SETTINGS CALLS ---
export const getNotificationSettings = async () => {
  const res = await api.get("/notifications/settings");
  return res.data.data;
};

export const updateNotificationSettings = async (payload: NotificationSettingsAPI) => {
  const res = await api.put("/notifications/settings", payload);
  return res.data;
};

// --- DATA FETCHING CALLS ---

export const getInboxNotifications = async (): Promise<NotificationItem[]> => {
  const res = await api.get("/notifications/inbox");
  return res.data.data;
};

export const getTransactionNotifications = async (): Promise<NotificationItem[]> => {
  const res = await api.get("/notifications/transactions");
  return res.data.data;
};

// --- MAPPING UTILS ---
export const apiToUI = (apiData: NotificationSettingsAPI) => ({
  marketing: Boolean(apiData.push_enabled),
  emailNotifications: Boolean(apiData.email_enabled),
  priceAlerts: Boolean(apiData.gold_enabled),
  rewards: Boolean(apiData.reward_enabled),
  transactions: Boolean(apiData.transaction_enabled),
});

export const uiToAPI = (uiData: any): NotificationSettingsAPI => ({
  push_enabled: uiData.marketing ? 1 : 0,
  email_enabled: uiData.emailNotifications ? 1 : 0,
  gold_enabled: uiData.priceAlerts ? 1 : 0,
  reward_enabled: uiData.rewards ? 1 : 0,
  transaction_enabled: uiData.transactions ? 1 : 0,
});


// Add these to your existing API file

export const getUnreadCount = async () => {
  const res = await api.get("/notifications/unread-count");
  return res.data; // Should return { total_unread: 12, ... }
};

export const markInboxRead = async () => {
  const res = await api.post("/notifications/inbox/mark-all-read");
  return res.data;
};

export const markTransactionsRead = async () => {
  const res = await api.post("/notifications/transactions/mark-all-read");
  return res.data;
};