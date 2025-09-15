import axios from 'axios';
import { API_BASE_URL } from '../config';

const token = localStorage.getItem("token"); // or from state



export const createCall = async (callData) => {
  const response = await axios.post(`${API_BASE_URL}/calls/`, callData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getCalls = async () => {
  const response = await axios.get(`${API_BASE_URL}/calls/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
