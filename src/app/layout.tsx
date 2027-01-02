import type { Metadata } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { MotionRoot } from '@/components/motion/MotionPrimitives';

export const metadata: Metadata = {
  title: {
    default: 'CV Builder: Honest CVs for Any Country',
    template: '%s | CV Builder',
  },
  description:
    'Enter your profile once and export a CV in US, UK, German, Europass, Academic, or Technical format with your Evidence Vault.',
  keywords: [
    'CV Builder',
    'Resume Builder',
    'Europass CV',
    'German Lebenslauf',
    'Academic CV',
    'ATS-safe CV',
    'Evidence Vault',
    'CV Doctor',
    'English French CV',
  ],
  openGraph: {
    title: 'CV Builder: One Profile. Every CV Format.',
    description:
      'Build one verified profile and adapt it to US, UK, German, Europass, Academic, and Technical CV conventions. Free to build and preview.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CV Builder: Honest CVs for Any Country',
    description:
      'One profile. Six regional CV formats. Evidence Vault + CV Doctor + Job Matching.',
  },
};

const themeInitScript = `
(function() {
  try {
    var mode = localStorage.getItem('cv-builder-theme') || 'system';
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = mode === 'dark' || (mode === 'system' && prefersDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-page text-ink"
      >
        <ThemeProvider>
          <LanguageProvider>
            <MotionRoot>{children}</MotionRoot>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
