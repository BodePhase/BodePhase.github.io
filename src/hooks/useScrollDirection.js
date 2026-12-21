import { useState, useEffect } from 'react';

const SCROLL_UP = 'up';
const SCROLL_DOWN = 'down';

const useScrollDirection = ({
  initialDirection = SCROLL_DOWN,
  thresholdPixels = 12,
  off = false,
} = {}) => {
  const [scrollDir, setScrollDir] = useState(initialDirection);

  useEffect(() => {
    if (off || typeof window === 'undefined') {
      setScrollDir(initialDirection);
      return;
    }

    let lastScrollY = Math.max(window.scrollY, 0);
    let ticking = false;

    const updateScrollDir = () => {
      const scrollY = window.scrollY;

      // Protezione elastic bounce superiore su iOS Safari
      if (scrollY <= 0) {
        setScrollDir(SCROLL_UP);
        lastScrollY = 0;
        ticking = false;
        return;
      }

      if (Math.abs(scrollY - lastScrollY) < thresholdPixels) {
        ticking = false;
        return;
      }

      setScrollDir(scrollY > lastScrollY ? SCROLL_DOWN : SCROLL_UP);
      lastScrollY = scrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollDir);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [initialDirection, thresholdPixels, off]);

  return scrollDir;
};

export default useScrollDirection;
