import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import ProblemSolution from '@/components/landing/problem-solution';
import Features from '@/components/landing/features';
import AiFeatures from '@/components/landing/ai-features';
import RevenueModel from '@/components/landing/revenue-model';
import FutureVision from '@/components/landing/future-vision';
import Impact from '@/components/landing/impact';
import Cta from '@/components/landing/cta';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main>
        <Hero />
        <ProblemSolution />
        <Features />
        <AiFeatures />
        <RevenueModel />
        <FutureVision />
        <Impact />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}