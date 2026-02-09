import type { LoaderFunction } from 'react-router';
import { axiosInstance } from '../config/axios.config';

export const loadHealth: LoaderFunction = async () => {
  const res = await axiosInstance.get('/health-records');
  return res.data.data.healthRecords;
};
