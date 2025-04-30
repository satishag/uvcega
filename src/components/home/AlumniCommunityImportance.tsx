
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const AlumniCommunityImportance = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-alumni-navy mb-6">The Power of Our Alumni Community</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our alumni network is more than just a database of graduates—it's a thriving, interconnected community that fosters personal and professional growth. Being part of this network opens doors to mentorship, career opportunities, and lifelong friendships.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Alumni who stay connected report higher career satisfaction, more meaningful professional relationships, and a stronger sense of purpose through giving back to their alma mater and helping future generations.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              Whether you graduated last year or decades ago, your expertise, experience, and enthusiasm make our community stronger.
            </p>
            <Button className="bg-alumni-gold text-black hover:bg-alumni-gold/90">
              <Link to="/about" className="flex items-center">
                Learn More About Our Community <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=800&q=80" 
                alt="Alumni community members collaborating" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlumniCommunityImportance;
