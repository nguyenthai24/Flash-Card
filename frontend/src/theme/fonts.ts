import localFont from 'next/font/local';

export const authHeadingFont = localFont({
  src: './font/SVN-Poppins-Bold.ttf',
  display: 'swap',
  variable: '--font-auth-heading',
});

export const authBodyFont = localFont({
  src: './font/SVN-Poppins-Bold.ttf',
  display: 'swap',
  variable: '--font-auth-body',
});
