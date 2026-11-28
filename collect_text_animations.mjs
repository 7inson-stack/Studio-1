// collect_text_animations.mjs
// Playwright script to extract visible text elements and basic animation CSS info from the reference site.
// Saves a markdown inventory and screenshots per viewport.

import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const SITE_URL = 'https://intrstudio.framer.website/';
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 1024, height: 768 },
  { name: 'mobile', width: 390, height: 800 },
];

// Output directory inside the artifact folder
const artifactDir = path.resolve('C:/Users/Jinu/.gemini/antigravity/brain/908b98b9-d67a-43b1-aae7-f130a6358970/reference-analysis/text-motion');
fs.mkdirSync(artifactDir, { recursive: true });
const reportPath = path.join(artifactDir, 'text-element-inventory.md');

let reportLines = [];
reportLines.push('# Text Element Inventory (Collected via Playwright)');
reportLines.push('');
reportLines.push(`Reference site: ${SITE_URL}`);
reportLines.push('');

function getUniqueSelector(el) {
  if (el.id) return `#${el.id}`;
  const parts = [];
  while (el && el.nodeType === Node.ELEMENT_NODE && el !== document.body) {
    let selector = el.tagName.toLowerCase();
    if (el.className) {
      const classes = el.className.split(/\s+/).filter(Boolean).join('.');
      selector += `.${classes}`;
    }
    const siblings = Array.from(el.parentNode.children).filter(s => s.tagName === el.tagName);
    const index = siblings.indexOf(el) + 1;
    selector += `:nth-of-type(${index})`;
    parts.unshift(selector);
    el = el.parentElement;
  }
  return parts.join(' > ');
}

async function captureViewport(viewport) {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' });
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
  const page = await context.newPage();
  await page.goto(SITE_URL, { waitUntil: 'load' });
  await page.waitForTimeout(500); // reduced wait

  // Gather visible text elements
  const elements = await page.$$eval('*', (nodes) => {
    return nodes.filter((el) => {
      const style = window.getComputedStyle(el);
      const visible = style && style.visibility !== 'hidden' && style.display !== 'none' && el.offsetParent !== null;
      const txt = (el.innerText || '').trim();
      return visible && txt.length > 0;
    }).map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        selector: (function getSel(e){
          if (e.id) return `#${e.id}`;
          const parts=[]; while(e && e.nodeType===Node.ELEMENT_NODE && e!==document.body){
            let sel=e.tagName.toLowerCase();
            if(e.className){
              const cls=e.className.split(/\s+/).filter(Boolean).join('.');
              sel+=`.${cls}`;
            }
            const siblings=Array.from(e.parentNode.children).filter(s=>s.tagName===e.tagName);
            const idx=siblings.indexOf(e)+1;
            sel+=`:nth-of-type(${idx})`;
            parts.unshift(sel);
            e=e.parentElement;
          }
          return parts.join(' > ');
        })(el),
        text: el.innerText.trim(),
        initial: {
          opacity: window.getComputedStyle(el).opacity,
          transform: window.getComputedStyle(el).transform,
          filter: window.getComputedStyle(el).filter,
          clipPath: window.getComputedStyle(el).clipPath,
        },
        animationName: window.getComputedStyle(el).animationName,
        animationDuration: window.getComputedStyle(el).animationDuration,
        animationDelay: window.getComputedStyle(el).animationDelay,
        animationTimingFunction: window.getComputedStyle(el).animationTimingFunction,
        transitionProperty: window.getComputedStyle(el).transitionProperty,
        transitionDuration: window.getComputedStyle(el).transitionDuration,
        transitionDelay: window.getComputedStyle(el).transitionDelay,
        transitionTimingFunction: window.getComputedStyle(el).transitionTimingFunction,
        rect: { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) },
      };
    });
  });

  // Full page screenshot
  const screenshotPath = path.join(artifactDir, `full-${viewport.name}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });

  reportLines.push(`## ${viewport.name.charAt(0).toUpperCase() + viewport.name.slice(1)} (${viewport.width}×${viewport.height})`);
  reportLines.push('');
  reportLines.push(`![](./full-${viewport.name}.png)`);
  reportLines.push('');
  reportLines.push('| Selector | Text | Anim Name | Duration | Delay | Timing | Init Opacity | Final Opacity | Notes |');
  reportLines.push('|---|---|---|---|---|---|---|---|---|');

  for (const el of elements) {
    // Wait for possible animation to finish
    await page.waitForTimeout(2000);
    const final = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return {};
      const cs = window.getComputedStyle(el);
      return { opacity: cs.opacity, transform: cs.transform, filter: cs.filter, clipPath: cs.clipPath };
    }, el.selector);
    const notes = [];
    if (el.animationName && el.animationName !== 'none') notes.push('anim');
    if (el.transitionProperty && el.transitionProperty !== 'none') notes.push('trans');
    if (el.initial.opacity !== final.opacity) notes.push('opacity‑change');
    reportLines.push(`| ${el.selector} | ${el.text.replace(/\|/g, '\\|')} | ${el.animationName} | ${el.animationDuration} | ${el.animationDelay} | ${el.animationTimingFunction} | ${el.initial.opacity} | ${final.opacity || '—'} | ${notes.join(', ')} |`);
  }

  await browser.close();
}

(async () => {
  for (const vp of VIEWPORTS) {
    await captureViewport(vp);
  }
  fs.writeFileSync(reportPath, reportLines.join('\n'));
  console.log('Report written to', reportPath);
})();
