import { cookies } from 'next/headers';

export const ACCESS_TOKEN_COOKIE = 'cmos_access_token';

export function getAccessToken(): string | undefined {
  return cookies().get(ACCESS_TOKEN_COOKIE)?.value;
}
