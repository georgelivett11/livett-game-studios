import { useEffect, useRef, useState } from 'react';

type Callback = (entry: IntersectionObserverEntry) => void;

// One shared observer for every reveal on the page keeps scrolling cheap.
let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, Callback>();

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) callbacks.get(entry.target)?.(entry);
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );
  }
  return observer;
}

/** Becomes true the first time the element scrolls into view (and stays true). */
export function useInView<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = getObserver();
    callbacks.set(node, (entry) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.unobserve(node);
        callbacks.delete(node);
      }
    });
    io.observe(node);
    return () => {
      io.unobserve(node);
      callbacks.delete(node);
    };
  }, [inView]);

  return [ref, inView] as const;
}
