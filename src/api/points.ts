import api from "./axios";

export interface PointsResponse {
  success: boolean;
  data: {
    points: {
      total: number;
    };
    conversion: {
      points_per_rupee: number;
      rupee_per_point: number;
    };
  };
}

export interface UsePointsResponse {
  success: boolean;
  message: string;
  data: {
    used_points: number;
    credited_rupees: number;
    remaining_points: number;
  };
}

// Fetch balance and dynamic conversion rates
export const getPointsBalance = async (): Promise<PointsResponse> => {
  const response = await api.get("/rewards/points");
  return response.data;
};

// Process the conversion
export const convertPointsToWallet = async (points: number): Promise<UsePointsResponse> => {
  const response = await api.post("/rewards/use-points", { points });
  return response.data;
};

// Add these interfaces to your api file
export interface RewardNotification {
  id: number;
  title: string;
  message: string;
  points: number;
  created_at: string;
}

export interface MyPointsResponse {
  success: boolean;
  data: {
    total_points: number;
    percentage_increase: number;
    latest_notifications: RewardNotification[];
  };
}

// Fetch the full reward points data
export const getMyPoints = async (): Promise<MyPointsResponse> => {
  const response = await api.get("/rewards/my-points");
  return response.data;
};