import api from "./axios";

// ================= TYPES =================

export interface NomineeKyc {
  nominee_name: string;
  nominee_relation: string;
  nominee_dob: string;
  document_type: string;
  document_number: string;
  verified_at: string;
  status: "pending" | "approved" | "rejected";
  rejection_reason?: string;
}

export interface NomineeResponse {
  success: boolean;
  nominee_kyc?: NomineeKyc;
}

// ================= GET STATUS =================

export const getNomineeStatus = async (): Promise<NomineeResponse> => {
  try {
    const { data } = await api.get("/nominee/status");
    return data;
  } catch (err) {
    console.error("Error fetching nominee status:", err);
    return { success: false };
  }
};

// ================= SUBMIT FORM (FILE UPLOAD) =================

// Keep payload type for form-side type safety
export interface SubmitNomineePayload {
  nominee_name: string;
  nominee_dob: string;
  nominee_relation: string;
  nominee_mobile: string;
  document_type: string;
  document_number: string;
  document_image: File;
}

// API expects multipart/form-data
export const submitNominee = async (payload: SubmitNomineePayload) => {
  try {
    const formData = new FormData();
    formData.append("full_name", payload.nominee_name);
    formData.append("dob", payload.nominee_dob);
    formData.append("relationship", payload.nominee_relation);
    formData.append("phone", payload.nominee_mobile);
    formData.append("document_type", payload.document_type);
    formData.append("document_number", payload.document_number);
    formData.append("document_image", payload.document_image);

    const { data } = await api.post("/nominee/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  } catch (err) {
    console.error("Error submitting nominee form:", err);
    throw err;
  }
};
