import { useEffect } from 'react';
import { absoluteUrl } from '../config/site';
import type { RouteMeta } from '../config/routes';

const DEFAULT_SHARE_IMAGE = { src: '/og/livett-og.jpg', alt: 'LIVETT GAME STUDIOS — We build worlds worth getting lost in.' };

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attr, value);
}

/** Keeps <head> metadata in sync during client-side navigation. */
export function useRouteMeta(meta: RouteMeta, pathname: string) {
  useEffect(() => {
    const url = absoluteUrl(meta.noindex ? pathname : meta.path);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow');
    const image = meta.ogImage ?? DEFAULT_SHARE_IMAGE;
    setMeta('meta[property="og:image"]', 'content', absoluteUrl(image.src));
    setMeta('meta[property="og:image:alt"]', 'content', image.alt);
    setMeta('meta[name="twitter:image"]', 'content', absoluteUrl(image.src));
    setMeta('meta[name="twitter:image:alt"]', 'content', image.alt);
  }, [meta, pathname]);
}
