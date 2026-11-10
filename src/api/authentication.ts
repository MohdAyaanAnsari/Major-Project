import api from "./axios";

// REGISTER
export const registerUser = (data: {
  username: string;
  email: string;
  password: string;
  phone: string;
  referral_code?: string;
}) => {
  return api.post("/auth/register", data);
};

// VERIFY OTP
export const verifyOtp = (data: { email: string; otp: string }) => {
  return api.post("/auth/verify-otp", data);
};

export const verifyPassOtp = (data: { email: string; otp: string}) => {
  return api.post("/profile/password-reset/verify-otp", data);
};


// LOGIN
export const loginUser = async (email: string, password: string) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
};

// LOGOUT
export const logoutUser = async () => {
  try {
    const res = await api.post("/auth/logout"); // your backend logout endpoint
    return res.data;
  } catch (err) {
    console.error("Logout failed", err);
  }
};

export const sendForgotPasswordOtp = async (email: string) => {
  const res = await api.post(
    "/profile/password-reset/send-otp",
    { email }
  );
  return res.data;
};



// RESET PASSWORD
export const resetPasswordApi = (data: {
  newPassword: string;
  resetToken: string;
}) => {
  return api.post("/profile/password-reset", data);
};
