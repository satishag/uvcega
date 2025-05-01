import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, LogIn } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-sm py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-alumni-blue flex items-center justify-center">
              <span className="text-white font-bold font-playfair text-lg">A</span>
            </div>
            <div className="font-playfair font-bold text-xl text-alumni-navy">
              Alumni <span className="text-alumni-gold">Association</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link to="/" className="px-3 py-2 text-alumni-blue hover:text-alumni-navy transition-colors">Home</Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="px-3 py-2 text-alumni-blue hover:text-alumni-navy transition-colors">About</button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild><Link to="/about">Overview</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/about/objectives">Objectives</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/about/office-bearers">Office Bearers</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/about/history">History</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/about/bylaws">Bylaws</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/about/agm-reports">AGM Reports</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="px-3 py-2 text-alumni-blue hover:text-alumni-navy transition-colors">Initiatives</button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild><Link to="/initiatives">All Initiatives</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/initiatives/scholarships">Scholarships</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/initiatives/rd-labs">R&D Labs</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/initiatives/skill-development">Skill Development</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/initiatives/events">Alumni Events</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/initiatives/achievers">Young Achievers</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/initiatives/reunions">Reunions</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Link to="/entrepreneurs" className="px-3 py-2 text-alumni-blue hover:text-alumni-navy transition-colors">Entrepreneurs</Link>
            <Link to="/well-known-alumni" className="px-3 py-2 text-alumni-blue hover:text-alumni-navy transition-colors">Notable Alumni</Link>
            <Link to="/gallery" className="px-3 py-2 text-alumni-blue hover:text-alumni-navy transition-colors">Gallery</Link>
            <Link to="/contact" className="px-3 py-2 text-alumni-blue hover:text-alumni-navy transition-colors">Contact</Link>
            
            <Button className="ml-2 bg-alumni-gold text-black hover:bg-alumni-gold/90">Join Us</Button>
            <Button 
              variant="outline" 
              className="ml-2 border-alumni-blue text-alumni-blue hover:bg-alumni-blue/10"
              onClick={() => navigate('/admin/login')}
            >
              <LogIn className="mr-2 h-4 w-4" /> Login
            </Button>
          </nav>

          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleMobileMenu}
            className="md:hidden"
          >
            <Menu />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 animate-fade-in">
            <div className="flex flex-col space-y-2">
              <Link to="/" className="px-3 py-2 text-alumni-blue hover:bg-gray-100 rounded-md" onClick={toggleMobileMenu}>Home</Link>
              <Link to="/about" className="px-3 py-2 text-alumni-blue hover:bg-gray-100 rounded-md" onClick={toggleMobileMenu}>About</Link>
              <Link to="/initiatives" className="px-3 py-2 text-alumni-blue hover:bg-gray-100 rounded-md" onClick={toggleMobileMenu}>Initiatives</Link>
              <Link to="/entrepreneurs" className="px-3 py-2 text-alumni-blue hover:bg-gray-100 rounded-md" onClick={toggleMobileMenu}>Entrepreneurs</Link>
              <Link to="/well-known-alumni" className="px-3 py-2 text-alumni-blue hover:bg-gray-100 rounded-md" onClick={toggleMobileMenu}>Notable Alumni</Link>
              <Link to="/gallery" className="px-3 py-2 text-alumni-blue hover:bg-gray-100 rounded-md" onClick={toggleMobileMenu}>Gallery</Link>
              <Link to="/contact" className="px-3 py-2 text-alumni-blue hover:bg-gray-100 rounded-md" onClick={toggleMobileMenu}>Contact</Link>
              <Button className="mt-2 w-full bg-alumni-gold text-black hover:bg-alumni-gold/90">Join Us</Button>
              <Button 
                variant="outline" 
                className="mt-2 w-full border-alumni-blue text-alumni-blue hover:bg-alumni-blue/10"
                onClick={() => navigate('/admin/login')}
              >
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
