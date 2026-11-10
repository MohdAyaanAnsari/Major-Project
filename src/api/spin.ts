// api/spin.ts
import api from './axios'; // Adjust the path to where your base api file is located

export interface Reward {
  id: number;
  label: string;
  image: string;
  type: string;
  value: number;
}

/**
 * Fetches the list of all available rewards to render the wheel slices.
 */
export const fetchRewards = async (): Promise<Reward[]> => {
  // Using 'api' already points to http://localhost:3001/api/v1
  const response = await api.get('/rewards');
  // Accessing response.data.data based on your backend response structure
  return response.data.data;
};

/**
 * Calls the backend to determine the winner for the current user.
 */
export const claimSpinReward = async (): Promise<{ reward: Reward }> => {
  const response = await api.get('/rewards/spin');
  return response.data.data;
};