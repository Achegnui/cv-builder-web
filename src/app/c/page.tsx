import type { Metadata } from 'next';
import { PublicCvPage } from '@/components/app/PublicCvPage';

export const metadata: Metadata = {
  title: 'Shared CV',
  robots: {
    index: false,
    follow: false,
  },
  referrer: 'no-referrer',
};

export default function SharedCvRoute() {
  return <PublicCvPage />;
}
