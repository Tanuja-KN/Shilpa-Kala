/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const BRANDING_CONFIG = {
  logo: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="none" stroke="#5A5A40" stroke-width="2"/>
      <path d="M50 15 L85 85 L15 85 Z" fill="none" stroke="#5A5A40" stroke-width="1.5"/>
      <text x="50" y="95" text-anchor="middle" font-family="serif" font-size="6" fill="#5A5A40">HANDMADE IN KARNATAKA</text>
    </svg>
  `,
  colors: {
    primary: '#5A5A40', // Olive
    warmWhite: '#f5f5f0',
    ink: '#141414',
  },
  typography: {
    heritage: 'font-serif',
    utility: 'font-mono',
    ui: 'font-sans',
  }
};

export interface ProductDetails {
  id: string;
  name: string;
  woodType: string;
  price: string;
  image: string; // base64 or blob URL
  timestamp: number;
  aiSuggestedTitle?: string;
}
