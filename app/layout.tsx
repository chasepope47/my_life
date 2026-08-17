import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Recovery App - ACL Recovery Tracker',
  description: 'Track your ACL recovery progress with physical therapy, nutrition, and daily monitoring',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
