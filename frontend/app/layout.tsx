import DndProvider from '@/components/dnd/DndProvider';
import { CalendarProvider } from '@/context/CalendarContext';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Calendar Clone',
  description: 'A high-fidelity Google Calendar clone',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CalendarProvider>
          <DndProvider>
            {children}
          </DndProvider>
        </CalendarProvider>
      </body>
    </html>
  );
}
