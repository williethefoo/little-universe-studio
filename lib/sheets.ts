import { JWT } from 'google-auth-library';
export async function append(tab: string, row: string[]) {
  const auth = new JWT({ email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL, key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'), scopes: ['https://www.googleapis.com/auth/spreadsheets'] });
  await auth.request({ url: `https://sheets.googleapis.com/v4/spreadsheets/${process.env.SHEET_ID}/values/${tab}!A1:append?valueInputOption=RAW`, method: 'POST', data: { values: [row] } });
}
export const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
