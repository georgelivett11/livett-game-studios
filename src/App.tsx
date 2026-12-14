import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { Route, Routes } from 'react-router';
import { Layout } from './components/layout/Layout';
import { MotionPreferenceProvider, useMotionPreference } from './context/MotionPreference';
import {
  AboutPage,
  ContactPage,
  CookiePolicyPage,
  GameDetailPage,
  HomePage,
  NotFoundPage,
  PortfolioPage,
  PrivacyPolicyPage,
} from './routes/pages';
import './styles/base.css';
import './styles/utilities.css';

function MotionRoot({ children }: { children: ReactNode }) {
  const { calm } = useMotionPreference();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={calm ? 'always' : 'user'}>{children}</MotionConfig>
    </LazyMotion>
  );
}

export function App() {
  return (
    <MotionPreferenceProvider>
      <MotionRoot>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="portfolio/:slug" element={<GameDetailPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="cookie-policy" element={<CookiePolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </MotionRoot>
    </MotionPreferenceProvider>
  );
}
