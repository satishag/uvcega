
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const SpotifyPlaylist = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-alumni-navy to-alumni-blue text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Spotify Playlist - Left Half */}
          <div>
            <div className="text-left mb-6">
              <h2 className="text-3xl font-bold">UVCE Chronicles</h2>
              <p className="text-white/80 mt-2">
                Ever wondered what the alumni are up to, years after their graduation from UVCE?
                Connect and grow with the alumni network.
                Listen to their experiences in UVCE as well as their fields of expertise!
              </p>
            </div>

            <div className="rounded-lg overflow-hidden shadow-xl">
              <iframe data-testid="embed-iframe" src="https://open.spotify.com/embed/show/67bwm22QYMnHbQfVeteyIr/video?utm_source=generator&si=002fe77534df4eec" width="624" height="351" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
          </div>

          {/* E-Magazine - Right Half */}
          <div className="flex flex-col h-full">
            <div className="text-left mb-6">
              <h2 className="text-3xl font-bold">Sampada</h2>
              <p className="text-white/80 mt-2">
                Stay updated with the latest alumni news, achievements, and campus developments through Sampada, our monthly e-magazine.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg flex-grow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">November 2026 Edition</h3>
                <span className="bg-alumni-gold text-alumni-navy text-xs font-medium px-2.5 py-1 rounded">NEW</span>
              </div>

              <div className="flex mb-6">
                <div className="w-1/3 pr-4">
                  <img
                    src="/home-assets/Sampada-203_Front.JPG"
                    alt="Magazine Cover"
                    className="rounded-lg shadow-lg w-full h-auto"
                  />
                </div>
                <div className="w-2/3">
                  <h4 className="text-lg font-semibold mb-2">In This Issue:</h4>
                  <ul className="space-y-2 text-white/90 list-disc pl-5">
                    <li>Special Editorial about "VOICE" initiative</li>
                    <li>Campus Says about BTS 2026</li>
                    <li>Alumni Interviews from 2008-09</li>
                    <li>UVCE Campus News</li>
                    <li>IEEE & MARVEL Updates</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mt-auto">
                <Button asChild className="flex-1 bg-alumni-gold text-alumni-navy hover:bg-alumni-gold/90">
                  <a
                    href="https://uvcega.news.blog/2026/12/18/sampada-203/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read Online
                  </a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="flex-1 bg-white text-black border-white hover:bg-transparent hover:text-white hover:border-white"
                >
                  <a
                    href="https://fliphtml5.com/bookcase/qwagg/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Previous Issues <ArrowRight size={16} className="ml-2" />
                  </a>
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
