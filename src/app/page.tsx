'use client';

import { Hero } from '@/components/landing/Hero';
import { FeatureCards } from '@/components/landing/FeatureCards';
import { FlightSearchBar } from '@/components/landing/FlightSearchBar';

export default function Home() {
  return (
    <div className="stars-bg min-h-screen">
      <Hero />
      <div className="max-w-4xl mx-auto px-6 -mt-20 relative z-10">
        <FlightSearchBar />
      </div>
      <FeatureCards />
      <footer className="text-center py-12 text-gray-500 text-sm">
        Powered by FlightSeatMap MCP
      </footer>
    </div>
  );
}
