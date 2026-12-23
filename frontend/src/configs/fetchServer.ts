'use server';

import { cookies, headers } from 'next/headers';
import { IFetchParams } from '~/types';
import { EAPI_STATUS_CODE, EAPI_STATUS_CODE_V2 } from '~/types/enums';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';

export default async function fetchServer<T = any>(
  input: string | URL | globalThis.Request,
  init?: IFetchParams['options']
): Promise<T | undefined> {
  if (init?.enable === false) return;

  const fetchInit = { ...init };
  const shouldAuthenticate = fetchInit.auth;
  delete fetchInit.auth;
  delete fetchInit.enable;
  const requestInput =
    shouldAuthenticate && !(input instanceof Request)
      ? new URL(input.toString(), API_BASE_URL)
      : input;

  const requestHeaders = new Headers(input instanceof Request ? input.headers : undefined);
  new Headers(fetchInit.headers).forEach((value, key) => requestHeaders.set(key, value));
  if (!requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  if (shouldAuthenticate) {
    const targetUrl = new URL(
      requestInput instanceof Request ? requestInput.url : requestInput.toString(),
      API_BASE_URL
    );
    const apiUrl = new URL(API_BASE_URL);
    const apiPath = apiUrl.pathname.replace(/\/+$/, '');
    const isApiRequest =
      targetUrl.origin === apiUrl.origin &&
      (targetUrl.pathname === apiPath || targetUrl.pathname.startsWith(`${apiPath}/`));

    if (!isApiRequest) {
      throw new Error('fetchServer auth requests must target NEXT_PUBLIC_API_URL');
    }

    const [cookieStore, requestHeadersStore] = await Promise.all([cookies(), headers()]);
    const cookiePairs: string[] = [];
    const accessToken = cookieStore.get('access_token')?.value;
    const refreshToken = cookieStore.get('refresh_token')?.value;

    if (accessToken) cookiePairs.push(`access_token=${accessToken}`);
    if (refreshToken && targetUrl.pathname.startsWith(`${apiPath}/auth/`)) {
      cookiePairs.push(`refresh_token=${refreshToken}`);
    }

    requestHeaders.delete('Cookie');
    if (cookiePairs.length > 0) requestHeaders.set('Cookie', cookiePairs.join('; '));

    const userAgent = requestHeadersStore.get('User-Agent');
    if (userAgent) requestHeaders.set('User-Agent', userAgent);
  }

  const response = await fetch(requestInput, {
    cache: 'no-cache',
    ...fetchInit,
    headers: requestHeaders,
  });

  if (!response.ok) return;

  const data = await response.json();
  if (
    data.error_code !== undefined &&
    data.error_code !== EAPI_STATUS_CODE.SUCCESS &&
    data?.status === false
  ) {
    return;
  }

  if (data?.code !== EAPI_STATUS_CODE_V2.SUCCESS && data?.error) return;

  return data?.data;
}
