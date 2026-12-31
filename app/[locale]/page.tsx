import Home from '@/components/Home';
import type { Locale } from '@/content/data';
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <Home locale={(await params).locale as Locale} />;
}
