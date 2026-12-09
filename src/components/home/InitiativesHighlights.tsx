
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type Initiative = {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
};

const initiatives: Initiative[] = [
  {
    id: 1,
    title: "Scholarship Fund",
    description:
      "Supporting meritorious and economically disadvantaged students with tuition assistance, book grants and living-expense support, so that no deserving student has to compromise their education because of financial constraints.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/initiatives/scholarships"
  },
  {
    id: 2,
    title: "R&D Lab Setup",
    description:
      "Establishing state-of-the-art research laboratories and innovation facilities on campus, giving students access to modern equipment, faculty mentors and funding to convert their ideas into working prototypes and patents.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/initiatives/rd-labs"
  },
  {
    id: 3,
    title: "Skill Development",
    description:
      "Running hands-on workshops, certification bootcamps and industry-training sessions that complement the curriculum and equip students with practical, in-demand skills — from coding and design to communication and leadership.",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/initiatives/skill-development"
  },
  {
    id: 4,
    title: "Young Achievers Program",
    description:
      "Recognizing and promoting exceptional talent among students and recent graduates through annual awards, speaking opportunities and seed support that helps young alumni pursue research, entrepreneurship and public service.",
    image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/initiatives/achievers"
  },
  {
    id: 5,
    title: "Reunion Events",
    description:
      "Bringing alumni together across batches and decades for annual meets, golden-jubilee celebrations and city-chapter gatherings that rekindle old friendships, honor shared memories and strengthen the community bond.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/initiatives/reunions"
  },
  {
    id: 6,
    title: "Mentorship Program",
    description:
      "Connecting experienced alumni with current students and recent graduates for one-on-one career guidance, resume reviews, mock interviews and long-term professional support through every step of their journey.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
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
          <Button variant="outline" className="mt-4 md:mt-0 shrink-0">
            <Link to="/initiatives" className="flex items-center">
              All Initiatives <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map(initiative => (
            <Card key={initiative.id} className="overflow-hidden hover-lift group border-0 shadow-md">
              <Link to={initiative.link} className="block">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={initiative.image}
                    alt={initiative.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-xl text-alumni-navy mb-2 group-hover:text-alumni-blue transition-colors">
                    {initiative.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-4 mb-4">
                    {initiative.description}
                  </p>
                  <span className="inline-flex items-center text-alumni-blue text-sm font-medium gap-1 group-hover:gap-2 transition-all">
                    Know more <ArrowRight size={16} />
                  </span>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InitiativesHighlights;
