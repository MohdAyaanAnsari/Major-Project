import api from "./axios";

export interface KycResponse {
  success: boolean;
  kyc?: {
    status: "pending" | "approved" | "rejected";
    full_name: string;
    email: string;
    phone: string;
    document_type: string;
    document_number: string;
    document_image_url: string;
    rejection_reason: string | null;
    verified_at: string | null;
    created_at: string;
  };
}

export const getKycStatus = async (): Promise<KycResponse> => {
  try {
    const res = await api.get("/kyc/status");
    return res.data;
  } catch (error: any) {

    // ✅ KYC not submitted (404 case)
    if (error.response?.status === 404) {
      return {
        success: false,
        kyc: undefined,
      };
    }

    // ✅ real server error
    throw error;
  }
};


export interface UploadKycPayload {
  full_name: string;
  email: string;
  phone: string;
  document_type: string;
  document_number: string;
  document_image: File;
}

export const uploadKyc = async (payload: UploadKycPayload): Promise<KycResponse> => {
  const formData = new FormData();
  formData.append("full_name", payload.full_name);
  formData.append("email", payload.email);
  formData.append("phone", payload.phone);
  formData.append("document_type", payload.document_type);
  formData.append("document_number", payload.document_number);
  formData.append("document_image", payload.document_image);

  const res = await api.post("/kyc/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};