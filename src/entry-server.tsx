import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';

export { ROUTES, NOT_FOUND_META } from './config/routes';
export { GAME_ROUTES } from './config/gameRoutes';
export { siteConfig } from './config/site';
export { preloadAllRoutes } from './routes/pages';

/** Renders a route to static HTML for prerendering. */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
