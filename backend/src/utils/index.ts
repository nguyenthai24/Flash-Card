import { createHash } from 'node:crypto';
import crypto from 'node:crypto';

// Tạo mã OTP
export const generateOTP = (length: number = 6): string => {
  return crypto.randomInt(100000, 1000000).toString();
};

export const sha256 = (s: string) =>
  createHash('sha256').update(s).digest('hex');
