import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FloatingNavbar } from '../components/FloatingNavbar';
import { Footer } from '../components/Footer';
import { ScrollToTop } from '../components/ScrollToTop';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { MobileStickyBar } from '../components/MobileStickyBar';

const TrioCraftChatbot = React.lazy(() =>
  import('../components/TrioCraftChatbot').then((m) => ({ default: m.TrioCraftChatbot }))
);

export const RootLayout: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1a1f22] selection:bg-[#FEE2E2] selection:text-[#991B1B] relative">
      <ScrollToTop />
      {isHome ? (
        <Outlet />
      ) : (
        <>
          <FloatingNavbar />
          <main className="flex-grow pt-24 relative z-10">
            <Outlet />
          </main>
          <Footer />
        </>
      )}
      <Suspense fallback={null}>
        <TrioCraftChatbot />
      </Suspense>
      <FloatingWhatsApp />
      <MobileStickyBar />
    </div>
  );
};
