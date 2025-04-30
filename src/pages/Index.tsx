
import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/home/HeroSection';
import EventsCalendar from '@/components/home/EventsCalendar';
import FeaturedAlumni from '@/components/home/FeaturedAlumni';
import SpotifyPlaylist from '@/components/home/SpotifyPlaylist';
import MembershipCTA from '@/components/home/MembershipCTA';
import InitiativesHighlights from '@/components/home/InitiativesHighlights';
import AlumniCommunityImportance from '@/components/home/AlumniCommunityImportance';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AlumniCommunityImportance />
        <EventsCalendar />
        <FeaturedAlumni />
        <SpotifyPlaylist />
        <InitiativesHighlights />
        <MembershipCTA />
      </main>
      <Footer />
    </>
  );
};

export default Index;
