// api/transaction.ts
import api from "./axios";

interface DepositResponse {
  success: boolean;
  message: string;
  data?: any;
}

interface TransactionItem {
  transaction_id: string;
  action: "DEPOSIT" | "WITHDRAW";
  metal_type: "gold_24K" | "gold_22K" | "gold_18K" | "silver" | "platinum";
  quantity: string;
  rate: number;
  bonus_value?: number;
  status: "PENDING" | "SUCCESS" | "REJECTED";
  transaction_mode: string;
  created_at: string;
}

interface Pagination {
  page: number;
  limit: number;
  total_records: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

interface TransactionsResponse {
  success: boolean;
  pagination: Pagination;
  data: TransactionItem[];
  message?: string;
}

interface TransactionDetailResponse {
  success: boolean;
  message?: string;
  data?: any; // You can replace 'any' with a specific interface if you know the exact detail structure
}


export const fetchMetalTransactions = async (
  page: number = 1,
  limit: number = 20
): Promise<TransactionsResponse> => {
  try {
    const response = await api.get(`/metals/all-metal-transactions?page=${page}&limit=${limit}`, {
      params: { page, limit },
    });

    return response.data;
  } catch (err: any) {
    console.error("Fetch Transactions Error:", err.response || err.message);
    return {
      success: false,
      pagination: {
        page: 1,
        limit: 0,
        total_records: 0,
        total_pages: 0,
        has_next: false,
        has_prev: false,
      },
      data: [],
      message: err.response?.data?.message || "Something went wrong",
    };
  }
};


export const downloadInvoice = async (transaction_id: string, filename: string = "invoice.pdf") => {
    try {
        const response = await api.get(`/metals/transactions/${transaction_id}/invoice`, {
            responseType: 'blob', // Important for handling PDF files
        });

        // Create a local URL for the binary data
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        
        document.body.appendChild(link);
        link.click();
        
        // Clean up
        link.parentNode?.removeChild(link);
        window.URL.revokeObjectURL(url);
        return { success: true };
    } catch (err: any) {
        console.error("Invoice Download Error:", err);
        return { success: false, message: "Failed to download invoice" };
    }
};

export const fetchTransactionHistoryDetail = async (
  transaction_id: string
): Promise<TransactionDetailResponse> => {
  try {
    const response = await api.get(`/metals/transactions/${transaction_id}/history`);
    return response.data;
  } catch (err: any) {
    console.error("Fetch Transaction Detail Error:", err.response || err.message);
    return {
      success: false,
      message: err.response?.data?.message || "Failed to fetch transaction details",
    };
  }
};

export const depositWallet = async (deposit_amount: number, payment_screenshot: File): Promise<DepositResponse> => {
  try {
    const formData = new FormData();
    formData.append("deposit_amount", deposit_amount.toString());
    formData.append("payment_screenshot", payment_screenshot);

    const response = await api.post("/wallet/deposit", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (err: any) {
    console.error("Deposit Error:", err.response || err.message);
    return {
      success: false,
      message: err.response?.data?.message || "Something went wrong",
    };
  }
};
