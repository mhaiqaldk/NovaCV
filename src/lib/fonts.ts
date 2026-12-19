import { Fraunces, Inter } from 'next/font/google';

// Downloaded once at build time and served from our own site, so visitors' browsers never call Google.
export const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-fraunces',
});

export const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
