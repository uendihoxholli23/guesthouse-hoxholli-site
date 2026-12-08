import './globals.css';
import { Fraunces, Inter } from 'next/font/google';
const serif = Fraunces({ subsets: ['latin', 'latin-ext'], variable: '--serif', display: 'swap' });
const sans = Inter({ subsets: ['latin', 'latin-ext'], variable: '--sans', display: 'swap' });
export const metadata = {
  title: 'Guesthouse Hoxholli – Gramsh, Albania',
  description: 'Villa with garden, balcony and free parking in Gramsh, Albania. Book directly via WhatsApp.'
};
export default function RootLayout({ children }) {
  return (<html lang="en" className={`${serif.variable} ${sans.variable}`}><body>{children}</body></html>);
}
