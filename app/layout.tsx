import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Edge Lab — Pocket Intelligence Workshop | এআই এজ ল্যাব',
  description:
    'A hands-on workshop on AI moving onto the phone itself, based on the AI updates of 30 December 2026 — lab stations, a Pocket Fit calculator, a readiness checklist and a reality check, with sources and dates. ৩০ ডিসেম্বর ২০২৬-এর এআই আপডেটের ভিত্তিতে ফোনেই এআই চলার হাতে-কলমে ওয়ার্কশপ।',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
