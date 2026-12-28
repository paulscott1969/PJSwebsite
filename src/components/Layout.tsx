import React, { Suspense, lazy } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { motion, AnimatePresence } from 'motion/react';
import { isPrerendered } from '@/lib/prerendered';

const StickyCallButton = lazy(() => import('./StickyCallButton'));
const Chatbot = lazy(() => import('./Chatbot'));

export default function Layout() {
  const { pathname } = useLocation();

  // Not on first load: the page is already readable then, so the visitor may have scrolled.
  const firstLoad = React.useRef(isPrerendered);
  React.useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={!isPrerendered}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <StickyCallButton />
        <Chatbot />
      </Suspense>
    </div>
  );
}
