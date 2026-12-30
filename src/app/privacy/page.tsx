import type { Metadata } from 'next';
import { LegalDraftPage } from '@/components/legal/LegalDraftPage';

export const metadata: Metadata = {
  title: 'Privacy Policy (Draft)',
  description: 'Draft plain-language privacy policy for CV Builder.',
};

export default function PrivacyPage() {
  return <LegalDraftPage docKey="privacy" />;
}
