
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type Initiative = {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
};

const initiatives: Initiative[] = [
  {
    id: 1,
    title: "Scholarship Fund",
    description: "Supporting deserving students with financial assistance to pursue their academic dreams.",
    icon: "🎓",
    link: "/initiatives/scholarships"
  },
  {
    id: 2,
    title: "R&D Lab Setup",
    description: "Establishing state-of-the-art research facilities to foster innovation and scientific advancement.",
    icon: "🔬",
    link: "/initiatives/rd-labs"
  },
  {
    id: 3,
    title: "Skill Development",
    description: "Providing hands-on workshops and training sessions to enhance students' practical skills.",
    icon: "💡",
    link: "/initiatives/skill-development"
  },
  {
    id: 4,
    title: "Young Achievers Program",
    description: "Recognizing and promoting exceptional talent among recent graduates and young alumni.",
    icon: "🏆",
    link: "/initiatives/achievers"
  },
  {
    id: 5,
    title: "Reunion Events",
    description: "Bringing alumni together to celebrate shared memories and strengthen the community bond.",
    icon: "🎉",
    link: "/initiatives/reunions"
  },
  {
    id: 6,
    title: "Mentorship Program",
    description: "Connecting experienced alumni with current students for career guidance and professional support.",
    icon: "👥",
    link: "/initiatives/mentorship"
  },
];

const InitiativesHighlights = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-alumni-navy">
              Our Initiatives
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Discover the various programs and projects undertaken by our alumni association to support 
              the university and its students.
            </p>
          </div>
          <Button variant="outline" className="mt-4 md:mt-0">
            <Link to="/initiatives" className="flex items-center">
              All Initiatives <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map(initiative => (
            <Card key={initiative.id} className="hover-lift">
              <CardContent className="p-6">
                <div className="text-4xl mb-4">
                  {initiative.icon}
                </div>
                <h3 className="font-semibold text-xl text-alumni-navy mb-2">
                  {initiative.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {initiative.description}
                </p>
                <Link 
                  to={initiative.link}
                  className="text-alumni-blue hover:text-alumni-navy flex items-center text-sm font-medium"
                >
                  Learn more <ArrowRight size={16} className="ml-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InitiativesHighlights;
