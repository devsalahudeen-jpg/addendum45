import './globals.css';
import Providers from './providers';

//react add
import { ReactNode, Suspense } from 'react';

export const metadata = {
  title: 'Auth App',
  description: 'Firebase Authentication with Next.js',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>

        <Suspense>
        <Providers>
          {children}
        </Providers>
        </Suspense>
      </body>
    </html>
  );
}
