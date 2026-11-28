import { useEffect, useState } from 'react';
import type { BreakpointMode } from '../data/cmsProjects';

function getBreakpoint(): BreakpointMode {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w >= 1200) return 'desktop';
  if (w >= 810) return 'tablet';
  return 'mobile';
}

export function useBreakpoint(): BreakpointMode {
  const [bp, setBp] = useState<BreakpointMode>(getBreakpoint);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1200px)');
    const mqTablet = window.matchMedia('(min-width: 810px) and (max-width: 1199.98px)');
    const update = () => setBp(getBreakpoint());

    mqDesktop.addEventListener('change', update);
    mqTablet.addEventListener('change', update);
    window.addEventListener('resize', update);
    return () => {
      mqDesktop.removeEventListener('change', update);
      mqTablet.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return bp;
}
