import api from "./axios";

export type ChartRange =
  | "1H"
  | "1D"
  | "1W"
  | "1M"
  | "6M"
  | "1Y";

/**
 * Normalizer → Accesses the specific range key from the API response
 * and maps the 'day' and 'price' fields.
 */
const normalizeChartData = (res: any, range: ChartRange) => {
  // console.log("🔍 Full API response:", res);
  // console.log("🔍 res.data:", res.data);
  
  // Try different possible structures
  const rawData = res.data.data?.[range] || res.data[range] || res.data || [];
  
  // console.log("🔍 Raw data for range", range, ":", rawData);
  
  if (!Array.isArray(rawData)) {
    console.error("❌ Raw data is not an array:", rawData);
    return [];
  }

  return rawData.map((item: any) => ({
    day: item.day, 
    price: Number(item.price),
  }));
};

/* ---------------- GOLD ---------------- */

export const getGold24KPriceChart = async (range: ChartRange) => {
  const res = await api.get("/metals/gold24k/price-chart", {
    params: { range },
  });
  return normalizeChartData(res, range);
};

export const getGold22KPriceChart = async (range: ChartRange) => {
  const res = await api.get("/metals/gold22k/price-chart", {
    params: { range },
  });
  return normalizeChartData(res, range);
};

export const getGold18KPriceChart = async (range: ChartRange) => {
  const res = await api.get("/metals/gold18k/price-chart", {
    params: { range },
  });
  return normalizeChartData(res, range);
};

/* ---------------- SILVER ---------------- */

export const getSilverPriceChart = async (range: ChartRange) => {
  const res = await api.get("/metals/silver/price-chart", {
    params: { range },
  });
  return normalizeChartData(res, range);
};

/* ---------------- PLATINUM ---------------- */

export const getPlatinumPriceChart = async (range: ChartRange) => {
  const res = await api.get("/metals/platinum/price-chart", {
    params: { range },
  });
  return normalizeChartData(res, range);
};