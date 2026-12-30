import type { Metadata } from 'next';
import { LegalDraftPage } from '@/components/legal/LegalDraftPage';

export const metadata: Metadata = {
  title: 'Terms of Service (Draft)',
  description: 'Draft plain-language terms of service for CV Builder.',
};

export default function TermsPage() {
  return <LegalDraftPage docKey="terms" />;
}
