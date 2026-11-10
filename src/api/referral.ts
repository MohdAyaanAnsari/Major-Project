import api from "./axios";

// Interface for the referral API response
export interface ReferralData {
  referral_code: string;
  referral_link: string;
  total_referrals: number;
  total_points: number;
}

// Function to fetch referral data
export const getReferralData = async (): Promise<ReferralData> => {
  try {
    const res = await api.get("/profile/referral-url", {
      withCredentials: true, // if your API uses cookies
    });

    const data = res.data?.data;

    if (!data) {
      throw new Error("Referral data not found in response");
    }

    return {
      referral_code: data.referral_code ?? "",
      referral_link: data.referral_url ?? "",
      total_referrals: data.total_referrals ?? "",
      total_points: data.total_points ?? "",
    };
  } catch (err) {
    console.error("Failed to fetch referral data:", err);
    throw err; // propagate error so the component can handle it
  }
};
