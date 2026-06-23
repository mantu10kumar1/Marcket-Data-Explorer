// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000'; // Node.js Gateway

export const uploadFeatherFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const fetchMetadata = async () => {
  const response = await axios.get(`${API_BASE_URL}/metadata`);
  return response.data;
};

export const fetchFilteredData = async (payload) => {
  const response = await axios.post(`${API_BASE_URL}/filter`, payload);
  return response.data;
};