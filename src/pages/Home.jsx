import { HeroSection } from '../components/sections/HeroSection';
import { PredictionsSection } from '../components/sections/PredictionsSection';
import { TimelineSection } from '../components/sections/TimelineSection';
import { BiasesSection } from '../components/sections/BiasesSection';
import { ExhibitionsSection } from '../components/sections/ExhibitionsSection';
import { CTASection } from '../components/sections/CTASection';

export const Home = () => {
  return (
    <main>
      <HeroSection />
      <PredictionsSection />
      <TimelineSection />
      <BiasesSection />
      <ExhibitionsSection />
      <CTASection />
    </main>
  );
};
