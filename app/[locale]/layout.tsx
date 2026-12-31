import '../globals.css';
export const metadata = { title: '小宇宙 Little Universe' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'zh-TW' }, { locale: 'en' }];
export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  return <html lang={(await params).locale}><body>{children}</body></html>;
}
