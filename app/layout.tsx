import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'BIZ AI — Digital experiences that move businesses forward',
  description: 'Immersive websites, intelligent automation and AI-powered digital experiences.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://bizai.ai'),
  alternates: { canonical: '/' },
  openGraph: { title: 'BIZ AI', description: 'We build digital experiences that move businesses forward.', type: 'website', url: 'https://bizai.ai' },
  twitter: { card: 'summary_large_image', title: 'BIZ AI', description: 'We build digital experiences that move businesses forward.' }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
