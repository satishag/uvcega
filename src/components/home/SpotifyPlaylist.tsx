
import React from 'react';

const SpotifyPlaylist = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-alumni-navy to-alumni-blue text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Alumni Playlist</h2>
          <p className="text-white/80 mt-2 max-w-2xl mx-auto">
            Enjoy our curated playlist featuring songs that bring back memories of your time on campus.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto rounded-lg overflow-hidden shadow-xl">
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
    </section>
  );
};

export default SpotifyPlaylist;
