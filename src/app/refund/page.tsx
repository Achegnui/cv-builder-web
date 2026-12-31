import type { Metadata } from 'next';
import { LegalDraftPage } from '@/components/legal/LegalDraftPage';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Plain-language refund policy for CV Builder 30-day passes.',
};

export default function RefundPage() {
  return <LegalDraftPage docKey="refund" />;
}
