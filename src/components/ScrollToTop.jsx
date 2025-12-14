import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  // This hook listens to the current URL
  const { pathname } = useLocation();

  useEffect(() => {
    // When the URL (pathname) changes, scroll to the top of the page instantly
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // This component doesn't render anything visible
};

export default ScrollToTop;