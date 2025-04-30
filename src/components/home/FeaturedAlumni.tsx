
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

type FeaturedAlumni = {
  id: number;
  name: string;
  graduationYear: string;
  profession: string;
  achievement: string;
  imageUrl: string;
};

const featuredAlumni: FeaturedAlumni[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    graduationYear: "1998",
    profession: "Neuroscientist",
    achievement: "Nobel Prize Winner in Medicine",
    imageUrl: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Raj Patel",
    graduationYear: "2005",
    profession: "Tech Entrepreneur",
    achievement: "Founder of RapidTech Solutions",
    imageUrl: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    name: "Emily Wong",
    graduationYear: "2010",
    profession: "Environmental Scientist",
    achievement: "UN Climate Action Award Recipient",
    imageUrl: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    name: "Michael Rodriguez",
    graduationYear: "1987",
    profession: "Film Director",
    achievement: "Academy Award Winner",
    imageUrl: "https://randomuser.me/api/portraits/men/67.jpg"
  },
];

const FeaturedAlumni = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-alumni-navy">
              Notable Alumni
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Celebrating the achievements and contributions of our distinguished alumni who have made significant impacts in their respective fields.
            </p>
          </div>
          <Button variant="outline" className="mt-4 md:mt-0">
            <Link to="/well-known-alumni" className="flex items-center">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredAlumni.map(alumni => (
            <Card key={alumni.id} className="overflow-hidden hover-lift">
              <CardContent className="p-0">
                <Link to={`/well-known-alumni/${alumni.id}`}>
                  <div className="aspect-square relative overflow-hidden">
                    <img 
                      src={alumni.imageUrl} 
                      alt={alumni.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg text-alumni-navy">
                      {alumni.name}
                    </h3>
                    <p className="text-sm text-alumni-gold font-medium">
                      Class of {alumni.graduationYear}
                    </p>
                    <p className="text-gray-600 mt-1">
                      {alumni.profession}
                    </p>
                    <p className="text-sm text-gray-500 mt-2 italic">
                      "{alumni.achievement}"
                    </p>
                  </div>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAlumni;
