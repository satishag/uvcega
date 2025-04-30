
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const Footer = () => {
  return (
    <footer className="bg-alumni-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-alumni-gold flex items-center justify-center">
                <span className="text-alumni-navy font-bold font-playfair text-lg">A</span>
              </div>
              <div className="font-playfair font-bold text-xl">
                Alumni <span className="text-alumni-gold">Association</span>
              </div>
            </div>
            <p className="text-white/70 mb-4">
              Connecting generations of graduates through shared experiences, continuing education, and 
              opportunities to give back to our alma mater.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="hover:text-alumni-gold transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" className="hover:text-alumni-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" className="hover:text-alumni-gold transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="mailto:alumni@university.edu" className="hover:text-alumni-gold transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white/70 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-white/70 hover:text-white transition-colors">About</Link></li>
              <li><Link to="/initiatives" className="text-white/70 hover:text-white transition-colors">Initiatives</Link></li>
              <li><Link to="/entrepreneurs" className="text-white/70 hover:text-white transition-colors">Entrepreneurs</Link></li>
              <li><Link to="/well-known-alumni" className="text-white/70 hover:text-white transition-colors">Notable Alumni</Link></li>
              <li><Link to="/gallery" className="text-white/70 hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/about/bylaws" className="text-white/70 hover:text-white transition-colors">Bylaws</Link></li>
              <li><Link to="/about/agm-reports" className="text-white/70 hover:text-white transition-colors">AGM Reports</Link></li>
              <li><Link to="/initiatives/scholarships" className="text-white/70 hover:text-white transition-colors">Scholarships</Link></li>
              <li><Link to="/initiatives/events" className="text-white/70 hover:text-white transition-colors">Events Calendar</Link></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Member Login</a></li>
              <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Information</h3>
            <address className="not-italic text-white/70">
              <p className="mb-2">Alumni Relations Office</p>
              <p className="mb-2">123 University Avenue</p>
              <p className="mb-2">College Town, ST 12345</p>
              <p className="mb-4">(123) 456-7890</p>
              <p>
                <a href="mailto:alumni@university.edu" className="text-alumni-gold hover:underline">
                  alumni@university.edu
                </a>
              </p>
            </address>
          </div>
        </div>
        
        <Separator className="my-8 bg-white/20" />
        
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Alumni Association. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0 text-sm text-white/60">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
