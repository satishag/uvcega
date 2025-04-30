
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SpotifyPlaylist = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-alumni-navy to-alumni-blue text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Spotify Playlist - Left Half */}
          <div>
            <div className="text-left mb-6">
              <h2 className="text-3xl font-bold">Alumni Playlist</h2>
              <p className="text-white/80 mt-2">
                Enjoy our curated playlist featuring songs that bring back memories of your time on campus.
              </p>
            </div>
            
            <div className="rounded-lg overflow-hidden shadow-xl">
              <iframe 
                src="https://open.spotify.com/embed/playlist/37i9dQZF1DX0XUsuxWHRQd?utm_source=generator&theme=0" 
                width="100%" 
                height="380" 
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="border-0"
                title="Alumni Playlist"
              ></iframe>
            </div>
          </div>
          
          {/* E-Magazine - Right Half */}
          <div className="flex flex-col h-full">
            <div className="text-left mb-6">
              <h2 className="text-3xl font-bold">Monthly E-Magazine</h2>
              <p className="text-white/80 mt-2">
                Stay updated with the latest alumni news, achievements, and campus developments through our monthly publication.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg flex-grow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">April 2025 Edition</h3>
                <span className="bg-alumni-gold text-alumni-navy text-xs font-medium px-2.5 py-1 rounded">NEW</span>
              </div>
              
              <div className="flex mb-6">
                <div className="w-1/3 pr-4">
                  <img 
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=400&q=80" 
                    alt="Magazine Cover" 
                    className="rounded-lg shadow-lg w-full h-auto"
                  />
                </div>
                <div className="w-2/3">
                  <h4 className="text-lg font-semibold mb-2">In This Issue:</h4>
                  <ul className="space-y-2 text-white/90 list-disc pl-5">
                    <li>Distinguished Alumni Award Winners 2025</li>
                    <li>Campus Expansion Project Update</li>
                    <li>Alumni Entrepreneurship Showcase</li>
                    <li>Research Breakthrough by Class of '05 Graduate</li>
                    <li>Upcoming Summer Events Calendar</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-4 mt-auto">
                <Button className="flex-1 bg-alumni-gold text-alumni-navy hover:bg-alumni-gold/90">
                  Read Online
                </Button>
                <Button variant="outline" className="flex-1 border-white/30 hover:bg-white/10">
                  <Link to="/e-magazine" className="flex items-center justify-center w-full">
                    Previous Issues <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpotifyPlaylist;
