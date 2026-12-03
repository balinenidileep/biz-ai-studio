'use client';
import dynamic from 'next/dynamic';

const Orb = dynamic(() => import('@/components/Orb'), {
  ssr: false,
  loading: () => <div className="orb-fallback" />,
});

export default function OrbLoader() {
  return <Orb />;
}
