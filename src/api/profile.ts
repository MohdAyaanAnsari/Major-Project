import api from "./axios";

export interface ProfileData {
  user: {
    username: string;
    phone: string;
    premium_member: boolean;
    email: string;
    profile_photo: string | null;
    kyc_verified: boolean;
    nominee: boolean;
  };
  wallet: {
    total_wealth: number;
    total_points: number;
    total_money: number;
    total_gold_grams: number;
    deposit_balance: number;
    daily_gold_grams: number;
    weekly_gold_grams: number;
    monthly_gold_grams: number;
    instant_gold_grams: number;
  };
}

export const getProfile = async (): Promise<ProfileData> => {
  const res = await api.get("/profile"); // baseURL already added

  const userData = res.data?.data?.user;
  const walletData = res.data?.data?.wallet;

  return {
    user: {
      username: userData?.username ?? "",
      phone: userData?.phone ?? "",
      email: userData?.email ?? "",
      kyc_verified: userData?.kyc_verified === 1,
      nominee: userData?.nominee === 1,
      premium_member: userData?.premium_member === 1,
      profile_photo: userData?.profile_photo ?? null,
    },
    wallet: {
      total_wealth: Number(walletData?.total_wealth ?? 0),
      total_points: Number(walletData?.total_points ?? 0),
      total_money: Number(walletData?.total_money ?? 0),
      total_gold_grams: Number(walletData?.total_gold_grams ?? 0),
      deposit_balance: Number(walletData?.deposit_balance ?? 0),
      daily_gold_grams: Number(walletData?.daily_gold_grams ?? 0),
      weekly_gold_grams: Number(walletData?.weekly_gold_grams ?? 0),
      monthly_gold_grams: Number(walletData?.monthly_gold_grams ?? 0),
      instant_gold_grams: Number(walletData?.instant_gold_grams ?? 0),
    },
  };
};

export const updateProfile = async (payload: FormData) => {
  const res = await api.put("/profile/update", payload, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const changePassword = async (payload: {
  old_password: string;
  new_password: string;
}) => {
  const res = await api.put("/profile/change-password", payload);
  return res.data;
};
