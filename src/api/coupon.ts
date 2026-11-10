import api from "./axios" // adjust if your axios instance path differs

// 1. check coupon exists or not
export const getIsCoupon = async () => {
  const res = await api.get("/metals/is-coupon")
  return res.data
}

// 2. check coupon applied status
export const getCouponStatus = async () => {
  const res = await api.get("/metals/apply-coupon")
  return res.data
}

// 3. apply coupon (during purchase)
export const applyCoupon = async (payload?: any) => {
  const res = await api.post("/metals/apply-coupon", payload)
  return res.data
}
export const removeCoupon = async (payload?: any) => {
  const res = await api.post("/metals/remove-coupon", payload)
  return res.data
}
