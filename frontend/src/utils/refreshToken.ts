"use client";

import axios from "axios";
import { IOriginRequest, axiosOAuth } from "~/configs/axiosClient";
import { PATHS } from "~/constants";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api"
).replace(/\/+$/, "");
let refreshRequest: Promise<void> | null = null;

export const handleRefreshToken = async (originalRequest: IOriginRequest) => {
  originalRequest._retry = true;
  refreshRequest ??= axios
    .post(`${API_BASE_URL}/auth/refresh`, undefined, { withCredentials: true })
    .then(() => undefined)
    .finally(() => {
      refreshRequest = null;
    });

  try {
    await refreshRequest;
  } catch (error) {
    if (typeof window !== "undefined") window.location.href = PATHS.HOME;
    throw error;
  }

  return axiosOAuth.request(originalRequest);
};
