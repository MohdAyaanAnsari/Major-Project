import api from "./axios"; // Adjust based on your axios instance location

export const withdrawAsset = async (data: {
  metal: string;
  bucket: string;
  grams: number;
  caret?: string;
}) => {
  const metalLower = data.metal.toLowerCase();
  
  // Dynamic endpoint selection based on metal type
  const endpoint = `metals/${metalLower}/withdraw`;

  // Dynamic payload construction
  const payload: any = {
    bucket: data.bucket.toLowerCase(),
  };

  if (metalLower === "gold") {
    payload.gold_grams = data.grams;
    payload.caret = data.caret; // Required for gold
  } else if (metalLower === "silver") {
    payload.silver_grams = data.grams;
  } else if (metalLower === "platinum") {
    payload.platinum_grams = data.grams;
  }

  const res = await api.post(endpoint, payload);
  return res.data;
};