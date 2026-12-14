import { ApproachSection } from '../../sections/home/ApproachSection';
import { BrandStatement } from '../../sections/home/BrandStatement';
import { HomeHero } from '../../sections/home/HomeHero';
import { IntroSection } from '../../sections/home/IntroSection';
import { PhilosophySection } from '../../sections/home/PhilosophySection';
import { PortfolioPreview } from '../../sections/home/PortfolioPreview';
import { ContactCta } from '../../sections/shared/ContactCta';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <IntroSection />
      <ApproachSection />
      <PortfolioPreview />
      <PhilosophySection />
      <BrandStatement />
      <ContactCta
        eyebrow={
          <>
            <span className="mono-num">06</span> Get in touch
          </>
        }
        titleLines={[
          'Have an idea?',
          <span key="t" className="gradient-text">
            Let&rsquo;s talk.
          </span>,
        ]}
        text="Have a question, collaboration enquiry or simply want to get in touch? We’d love to hear from you."
        cta="Start a conversation"
      />
    </>
  );
}
