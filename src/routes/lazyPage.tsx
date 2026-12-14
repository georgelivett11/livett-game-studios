import { use, type ComponentType, type ReactElement } from 'react';

export interface PreloadablePage {
  (): ReactElement;
  preload: () => Promise<void>;
}

/**
 * Route-level code splitting that cooperates with prerendering/hydration.
 * `preload()` is awaited for the current route before hydrating (and for all
 * routes before server rendering), so the first render never suspends and the
 * server HTML is reused as-is. Later navigations suspend inside a transition,
 * keeping the current page on screen until the next one has loaded.
 */
export function lazyPage(loader: () => Promise<{ default: ComponentType }>): PreloadablePage {
  let Component: ComponentType | null = null;
  let promise: Promise<void> | null = null;

  const preload = () => {
    promise ??= loader().then((module) => {
      Component = module.default;
    });
    return promise;
  };

  function Page() {
    if (!Component) use(preload());
    const Loaded = Component!;
    return <Loaded />;
  }

  Page.preload = preload;
  return Page;
}
