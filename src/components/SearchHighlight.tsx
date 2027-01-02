import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function SearchHighlight() {
  const location = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(location.search).get('highlight')?.trim();
    const main = document.querySelector('main');
    if (!query || !main) return;

    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const anchorId = location.hash ? decodeURIComponent(location.hash.slice(1)) : '';
    const anchor = anchorId ? document.getElementById(anchorId) : null;
    const highlights: HTMLElement[] = [];

    const highlightIn = (scope: Element) => {
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      let node = walker.nextNode();
      while (node) {
        const parent = node.parentElement;
        if (
          node.textContent?.trim()
          && parent
          && !parent.closest('script, style, noscript, textarea, input, select, button, mark')
        ) {
          textNodes.push(node as Text);
        }
        node = walker.nextNode();
      }

      for (const textNode of textNodes) {
        const text = textNode.textContent ?? '';
        const lowerText = text.toLowerCase();
        const matches: { start: number; end: number }[] = [];

        for (const term of terms) {
          let start = lowerText.indexOf(term);
          while (start !== -1) {
            const end = start + term.length;
            if (!matches.some((match) => start < match.end && end > match.start)) {
              matches.push({ start, end });
            }
            start = lowerText.indexOf(term, end);
          }
        }

        matches.sort((a, b) => b.start - a.start);
        for (const match of matches) {
          const range = document.createRange();
          range.setStart(textNode, match.start);
          range.setEnd(textNode, match.end);
          const mark = document.createElement('mark');
          mark.className = 'search-highlight';
          mark.append(range.extractContents());
          range.insertNode(mark);
          highlights.push(mark);
        }
      }
    };

    let scope: Element = anchor ?? main;
    highlightIn(scope);
    if (!anchor && highlights.length === 0) {
      scope = document.body;
      highlightIn(scope);
    }

    const firstHighlight = scope.querySelector<HTMLElement>('mark.search-highlight');
    if (!firstHighlight) return;

    firstHighlight.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const timer = window.setTimeout(() => {
      for (const mark of highlights) {
        const parent = mark.parentNode;
        if (parent) {
          parent.replaceChild(document.createTextNode(mark.textContent ?? ''), mark);
          parent.normalize();
        }
      }
    }, 2400);

    return () => {
      window.clearTimeout(timer);
      for (const mark of highlights) {
        const parent = mark.parentNode;
        if (parent) {
          parent.replaceChild(document.createTextNode(mark.textContent ?? ''), mark);
          parent.normalize();
        }
      }
    };
  }, [location.hash, location.pathname, location.search]);

  return null;
}
