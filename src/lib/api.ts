import axios from "axios";
import { getSession } from "next-auth/react";

const resolvedBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE ||
  process.env.API_BASE ||
  "/api";

export const api = axios.create({
  baseURL: resolvedBaseUrl,
});

api.interceptors.request.use(async (config) => {
  const session = await getSession();
  const token = (session as any)?.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


