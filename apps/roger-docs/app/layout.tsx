import { Geist, JetBrains_Mono, Syne } from 'next/font/google';
import { Provider } from '@/components/provider';
import './global.css';
import { ThemeProvider } from '@/components/theme-provider';

const geist = Geist({
  variable: "--font-sans",
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ['latin']
});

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
