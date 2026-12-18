import { useState, useEffect } from 'react';

export function checkIsMobileDevice() {
  if (typeof window === 'undefined') return false;
  const narrowViewport = window.innerWidth < 768;
  const coarseTouchPhone =
    Boolean(window.matchMedia?.('(pointer: coarse)').matches) &&
    Math.min(window.screen.width, window.screen.height) < 768;
  return Boolean(narrowViewport || coarseTouchPhone);
}

export function useIsMobileDevice() {
  const [isMobile, setIsMobile] = useState(checkIsMobileDevice);

  useEffect(() => {
    const update = () => setIsMobile(checkIsMobileDevice());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return isMobile;
}
