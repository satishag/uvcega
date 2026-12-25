
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { scrollToElement } from '@/lib/scroll';

// Define initiative types
type Initiative = {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  link: string;
};

const initiatives: Initiative[] = [
  {
    id: 'scholarships',
    title: 'Scholarships',
    description: 'Financial support for deserving students to pursue their academic dreams and achieve their full potential.',
    icon: '🎓',
    image: 'https://images.unsplash.com/photo-1532649538693-f3a2ec1bf8bd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/initiatives#scholarships'
  },
  {
    id: 'rd-labs',
    title: 'R&D Lab Setup',
    description: 'Establishing cutting-edge research facilities to foster innovation and scientific advancement.',
    icon: '🔬',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/initiatives/rd-labs'
  },
  {
    id: 'skill-development',
    title: 'Skill Development',
    description: 'Workshops, training sessions, and courses designed to enhance practical skills and career readiness.',
    icon: '💡',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/initiatives#skill-development'
  },
  {
    id: 'events',
    title: 'Alumni Events',
    description: 'Gatherings and programs that bring together alumni for networking, learning, and celebration.',
    icon: '🎉',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/initiatives#events'
  },
  {
    id: 'achievers',
    title: 'Young Achievers',
    description: 'Recognizing and promoting exceptional talent among recent graduates and young alumni.',
    icon: '🏆',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/initiatives#achievers'
  },
  {
    id: 'reunions',
    title: 'Reunions',
    description: 'Special gatherings for alumni classes to reconnect, reminisce, and renew friendships.',
    icon: '👥',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '/initiatives#reunions'
  },
];

const Initiatives = () => {
  const location = useLocation();

  // Scroll to the initiative card named in the URL hash (e.g. /initiatives#scholarships).
  React.useEffect(() => {
    const hash = decodeURIComponent(location.hash.replace('#', ''));
    if (!hash) return;

    requestAnimationFrame(() => {
      const el = document.getElementById(hash);
      if (el) scrollToElement(el);
    });
  }, [location.hash]);

  return (
    <main>
        {/* Hero Section */}
        <section className="bg-alumni-navy text-white pt-32 pb-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Initiatives</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Discover the various programs and projects we've undertaken to support our alma mater, current students, and the alumni community.
            </p>
          </div>
        </section>

        {/* Initiatives Overview */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl font-bold text-alumni-navy mb-4">Making a Difference Together</h2>
              <p className="text-gray-600">
                Through the generous support of our alumni community, we're able to implement a wide range of initiatives 
                that have a meaningful impact on campus and beyond. Each of these programs represents our commitment to 
                giving back and creating opportunities for future generations.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {initiatives.map(initiative => (
                <Card key={initiative.id} id={initiative.id} className="overflow-hidden hover-lift">
                  <CardContent className="p-0">
                    <div style={{ height: '200px', overflow: 'hidden' }}>
                      <img 
                        src={initiative.image} 
                        alt={initiative.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-3xl">{initiative.icon}</div>
                        <Link 
                          to={initiative.link}
                          className="text-alumni-blue hover:text-alumni-navy flex items-center text-sm font-medium"
                        >
                          Learn more <ArrowRight size={16} className="ml-1" />
                        </Link>
                      </div>
                      <h3 className="font-semibold text-xl text-alumni-navy mb-2">
                        {initiative.title}
                      </h3>
                      <p className="text-gray-600">
                        {initiative.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-alumni-navy text-center mb-12">Our Impact</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-alumni-gold mb-2">$2.5M</div>
                <p className="text-gray-600">Scholarships Awarded</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-alumni-gold mb-2">12</div>
                <p className="text-gray-600">Research Labs Funded</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-alumni-gold mb-2">5,000+</div>
                <p className="text-gray-600">Students Mentored</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-alumni-gold mb-2">200+</div>
                <p className="text-gray-600">Events Organized</p>
              </div>
            </div>
          </div>
        </section>

        {/* Get Involved CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="bg-alumni-navy rounded-lg p-8 md:p-12 text-white text-center max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Get Involved</h2>
              <p className="text-white/80 mb-8 max-w-2xl mx-auto">
                Our initiatives are powered by the participation and generosity of alumni like you. 
                Whether through volunteering your time, sharing your expertise, or making a donation, 
                you can make a difference in the lives of students and fellow alumni.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link 
                  to="/contact" 
                  className="bg-white text-alumni-navy px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors"
                >
                  Volunteer With Us
                </Link>
                <Link 
                  to="#" 
                  className="bg-alumni-gold text-alumni-navy px-6 py-3 rounded-md font-medium hover:bg-alumni-gold/90 transition-colors"
                >
                  Make a Donation
                </Link>
              </div>
            </div>
          </div>
        </section>
    </main>
  );
};

export default Initiatives;
