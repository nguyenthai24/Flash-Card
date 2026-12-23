'use client';

import { notifications } from '@mantine/notifications';
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { theme } from '~/constants';
import { EAPI_STATUS_CODE, EAPI_STATUS_CODE_V2 } from '~/types/enums';
import { handleRefreshToken } from '~/utils/refreshToken';

const cachingErrorCodes: number[] = [];
const SPECIAL_API_ERROR_CODE = [EAPI_STATUS_CODE.OTP_REQUIRED, EAPI_STATUS_CODE.PASSWORD_REQUIRED];

export interface IOriginRequest extends AxiosRequestConfig {
  _retry?: boolean;
}

const handleRequestError = (error: AxiosError): Promise<AxiosError> => {
  return Promise.reject(error);
};

const handleResponseSuccess = (response: AxiosResponse) => {
  const originalRequest = response.config as IOriginRequest;
  const error_code = response?.data?.error_code || response?.data?.errorCode;
  const code = response?.data?.code;
  const hasCode = typeof code === 'number';

  if (SPECIAL_API_ERROR_CODE.includes(error_code)) {
    throw response.data;
  }

  if (error_code === EAPI_STATUS_CODE.ACCOUNT_LOCKED) {
    throw response.data;
  }

  if (
    (error_code || code) === EAPI_STATUS_CODE.UNAUTHORIZATION &&
    !originalRequest._retry
  ) {
    return handleRefreshToken(originalRequest);
  }

  if (hasCode && code !== EAPI_STATUS_CODE_V2.SUCCESS) {
    const errorMessage = response?.data?.message || 'Đã có lỗi xảy ra!';
    notifications.show({
      title: errorMessage,
      message: '',
      color: theme.colors.RED,
    });
    throw response.data;
  }

  if (error_code !== EAPI_STATUS_CODE.SUCCESS && response?.data?.status === false) {
    const errorMessage = response?.data?.error_message || 'Đã có lỗi xảy ra!';
    const hasErrorCode = cachingErrorCodes.includes(error_code);

    const handleClose = () => {
      const index = cachingErrorCodes.findIndex((cachedCode) => cachedCode === error_code);
      if (index !== -1) cachingErrorCodes.splice(index, 1);
    };

    if (!hasErrorCode) {
      cachingErrorCodes.push(error_code);
      notifications.show({
        id: error_code,
        title: errorMessage,
        message: '',
        color: theme.colors.RED,
        onClose: handleClose,
      });
    } else {
      notifications.update({
        id: error_code,
        title: errorMessage,
        message: '',
        color: theme.colors.RED,
        onClose: handleClose,
      });
    }

    if (error_code === EAPI_STATUS_CODE.ACCOUNT_BANNED) {
      window.location.reload();
    }

    throw response.data;
  }

  if (response.config.method === 'get') return response.data.data;
  return response.data;
};

const handleResponseError = async (error: AxiosError) => {
  const originalRequest = error.config as IOriginRequest | undefined;
  if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
    return handleRefreshToken(originalRequest);
  }

  console.log('Request error: ', error);

  if (error.name === 'AxiosError') {
    notifications.show({
      title: 'Đã có lỗi xảy ra!',
      message: '',
      color: theme.colors.RED,
    });
  }

  return Promise.reject(error.response ?? error);
};

const getAxiosInstance = (serverUrl: string) => {
  const axiosInstance = axios.create({
    baseURL: serverUrl,
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
      'accept-language': 'vi-VN',
    },
  });

  axiosInstance.interceptors.request.use((config) => config, handleRequestError);
  axiosInstance.interceptors.response.use(handleResponseSuccess, handleResponseError);

  return axiosInstance;
};

export const axiosVihub = getAxiosInstance(process.env.NEXT_PUBLIC_VIHUB_API_URL);
export const axiosCRM = getAxiosInstance(process.env.NEXT_PUBLIC_CRM_API_URL);
export const axiosOAuth = getAxiosInstance(process.env.NEXT_PUBLIC_OAUTH_URL);
export const axiosAuth = getAxiosInstance(
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api'
);
