import { Geist, JetBrains_Mono, Syne } from 'next/font/google';
import { Provider } from '@/components/provider';
import './global.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Metadata } from 'next';
import { baseUrl } from '@/lib/shared';

const geist = Geist({
  variable: "--font-sans",
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ['latin']
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  description: "The official documentation for Roger",
  title: {
    template: "%s | Roger Docs",
    default: "Roger Docs"
  },
  openGraph: {
    type: "website",
    siteName: "Roger Docs",
  }
}

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <ThemeProvider />
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
