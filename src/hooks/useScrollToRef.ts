import { useRef, useEffect } from 'react';
import usePrevious from './usePrevious';

// A ref that will be scrolled to when the component mounts, if populated.
// Center the anchor in its nearest vertical scroll container.
//
// If a key is passed, changing the key also scrolls to the ref.

export type ScrollToRef<T extends HTMLElement> =
  React.MutableRefObject<T | null>;

export default function useScrollToRef<T extends HTMLElement, K = undefined>(
  key?: K,
): ScrollToRef<T> {
  const scrollToRef = useRef<T>(null);

  const prevKey = usePrevious(key);

  useEffect(() => {
    if (key !== undefined && key === prevKey) {
      return;
    }

    const anchor = scrollToRef.current;
    if (!anchor) return;

    // The desktop sidebar uses overflow-y: auto and isn't an offset parent.
    let container = anchor.parentElement;
    while (container) {
      const { overflowY } = window.getComputedStyle(container);
      if (overflowY === 'auto' || overflowY === 'scroll') {
        const rect = anchor.getBoundingClientRect();
        const top = container.getBoundingClientRect().top + container.clientTop;
        container.scrollTop +=
          rect.top - top + (rect.height - container.clientHeight) / 2;
        break;
      }
      container = container.parentElement;
    }
  }, [key, prevKey]);

  return scrollToRef;
}
