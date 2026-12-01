import { AtelierProvider } from '@/context/AtelierContext';
import LoginModal from '@/components/LoginModal';
import './globals.css';

export const metadata = {
  title: 'Matcha Atelier — Thời Trang Hữu Cơ & Quiet Luxury',
  description:
    'Matcha Atelier — thời trang hữu cơ tối giản, chất liệu linen và cotton tự nhiên, may chậm theo triết lý sống bền vững.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className="light scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md text-body-md antialiased selection:bg-secondary-container selection:text-on-secondary-fixed min-h-screen flex flex-col">
        <AtelierProvider>
          <LoginModal />
          {children}
        </AtelierProvider>
      </body>
    </html>
  );
}
