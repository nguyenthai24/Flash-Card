import { createHash } from 'node:crypto';

// Tạo mã OTP
export const generateOTP = (length: number = 6): string => {
  let otp = '';
  for (let i = 0; i < length; i++) {
    otp += Math.floor(Math.random() * 10).toString();
  }
  return otp;
};

export const sha256 = (s: string) =>
  createHash('sha256').update(s).digest('hex');
