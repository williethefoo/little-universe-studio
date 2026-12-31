export type Locale = 'zh-TW' | 'en';
type L = Record<Locale, string>;
export const t = (l: Locale, zh: string, en: string) => (l === 'en' ? en : zh);
export type Service = { id: string; name: L; mascot: string; color: string } &
  ({ status: 'active'; from: number; days: string; revisions: number } | { status: 'upcoming' });
const n = (zh: string, en: string): L => ({ 'zh-TW': zh, en });
export const services: Service[] = [
  { id: 'posters', name: n('海報與傳單設計', 'Posters & Flyers'), mascot: '05', color: '#a855f7', status: 'active', from: 2500, days: '5-7', revisions: 3 },
  { id: 'banners', name: n('社群與廣告橫幅', 'Social Banners'), mascot: '02', color: '#ff5e7e', status: 'active', from: 1200, days: '3-5', revisions: 2 },
  { id: 'line-stickers', name: n('LINE 貼圖委託', 'LINE Sticker Packs'), mascot: '04', color: '#34e89e', status: 'active', from: 3800, days: '7-10', revisions: 2 },
  { id: 'merchandise', name: n('周邊商品', 'Merchandise'), mascot: '01', color: '#ffb84d', status: 'upcoming' },
  { id: 'ui-ux', name: n('介面設計', 'UI/UX Design'), mascot: '07', color: '#2dd4bf', status: 'upcoming' },
  { id: 'video-motion', name: n('影音動畫', 'Video & Motion'), mascot: '03', color: '#38f2d2', status: 'upcoming' },
];
