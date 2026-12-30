import React from 'react';
import { AdminPortalProvider } from '@/components/admin/AdminPortalContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminPortalProvider>{children}</AdminPortalProvider>;
}
