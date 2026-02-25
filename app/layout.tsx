import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MetaBox.mu | Agentic Dark',
  description: 'Cyber-corporate dark landing page with a business process automator.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
