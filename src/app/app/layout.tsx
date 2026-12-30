import React from 'react';
import { AppDataProvider } from '@/components/app/AppDataProvider';

export default function AppRootLayout({ children }: { children: React.ReactNode }) {
  return <AppDataProvider>{children}</AppDataProvider>;
}
