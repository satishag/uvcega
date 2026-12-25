
import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import ComingUpTiles from '@/components/home/ComingUpTiles';
import AlumniCommunityImportance from '@/components/home/AlumniCommunityImportance';
import BenefitsAndEvents from '@/components/home/BenefitsAndEvents';
import FeaturedAlumni from '@/components/home/FeaturedAlumni';
import SpotifyPlaylist from '@/components/home/SpotifyPlaylist';
import InitiativesHighlights from '@/components/home/InitiativesHighlights';
import StatsCounter from '@/components/home/StatsCounter';
import MembershipCTA from '@/components/home/MembershipCTA';
import LatestBlogPosts from '@/components/home/LatestBlogPosts';

const Index = () => {
  return (
    <main>
      {/* 1. Hero slider + Announcements */}
      <HeroSection />
      {/* 2. Coming Up tiles */}
      <ComingUpTiles />
      {/* 3. The Power of Our Alumni Community */}
      <AlumniCommunityImportance />
      {/* 4. Benefits to UVCEGA Members + Upcoming Events scroller */}
      <BenefitsAndEvents />
      {/* 5. Notable Alumni carousel */}
      <FeaturedAlumni />
      {/* 6. UVCE Chronicles + Sampada */}
      <SpotifyPlaylist />
      {/* 7. Our Initiatives tiles */}
      <InitiativesHighlights />
      {/* 8. Impact counters */}
      <StatsCounter />
      <MembershipCTA />
      {/* 9. Latest blog posts from uvcega.news.blog */}
      <LatestBlogPosts />
    </main>
  );
};

export default Index;
