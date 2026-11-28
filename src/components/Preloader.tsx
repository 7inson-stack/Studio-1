import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TRANSITIONS } from '../animations/presets';
import './Preloader.css';

type PreloaderStage = '01' | '02' | '03';

export function Preloader() {
  const [stage, setStage] = useState<PreloaderStage>('01');
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stripExtensionAttrs = (el: Element) => {
      for (const attr of Array.from(el.attributes)) {
        if (attr.name.startsWith('data-darkreader')) {
          el.removeAttribute(attr.name);
        }
      }
    };
    stripExtensionAttrs(root);
    root.querySelectorAll('*').forEach(stripExtensionAttrs);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.attributeName?.startsWith('data-darkreader') && m.target instanceof Element) {
          m.target.removeAttribute(m.attributeName);
        }
      }
    });
    observer.observe(root, { attributes: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('stop-scroll');
    document.body.classList.add('stop-scroll');

    const t1 = window.setTimeout(() => setStage('02'), 50);
    const t2 = window.setTimeout(() => {
      setStage('03');
      document.documentElement.classList.remove('stop-scroll');
      document.body.classList.remove('stop-scroll');
    }, 1400);
    const t3 = window.setTimeout(() => setHidden(true), 2300);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      document.documentElement.classList.remove('stop-scroll');
      document.body.classList.remove('stop-scroll');
    };
  }, []);

  if (hidden) return null;

  const isLocked = stage !== '03';
  const chars = ['i', 'n', 't', 'r'];

  return (
    <div
      ref={rootRef}
      className="preloader-root"
      aria-hidden="true"
      data-frameruni-stop-scroll={isLocked ? 'true' : undefined}
    >
      <motion.div
        className="preloader-curtain"
        initial={{ top: '96%', height: '5%' }}
        animate={
          stage === '01'
            ? { top: '96%', height: '5%' }
            : stage === '02'
              ? { top: '0%', height: '100%' }
              : { top: '-43px', height: '45px' }
        }
        transition={stage === '03' ? TRANSITIONS.preloaderExit : TRANSITIONS.preloaderCurtain}
      >
        <div className="preloader-brand">
          <span className="preloader-brand-word">
            {chars.map((ch, idx) => (
              <motion.span
                key={idx}
                className="preloader-brand-char"
                initial={{ opacity: 0.001, filter: 'blur(10px)', y: 10 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{
                  ...TRANSITIONS.preloaderBrandChar,
                  delay: 0.4,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="preloader-brand-reg"
            initial={{ opacity: 0.001, filter: 'blur(10px)', y: 10 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{
              ...TRANSITIONS.preloaderBrandChar,
              delay: 0.4,
            }}
          >
            ®
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
}
