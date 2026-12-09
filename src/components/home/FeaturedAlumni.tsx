
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import CarouselNavButtons from './hero/CarouselNavButtons';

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
  {
    id: 5,
    name: "Arjun Rao",
    graduationYear: "2001",
    profession: "Aerospace Engineer",
    achievement: "Lead Propulsion Engineer at ISRO",
    imageUrl: "https://randomuser.me/api/portraits/men/45.jpg"
  },
  {
    id: 6,
    name: "Priya Deshpande",
    graduationYear: "2008",
    profession: "Venture Capitalist",
    achievement: "Managing Partner at Beacon Ventures",
    imageUrl: "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    id: 7,
    name: "Vikram Shetty",
    graduationYear: "1995",
    profession: "Civil Engineer",
    achievement: "Built metro networks across 3 cities",
    imageUrl: "https://randomuser.me/api/portraits/men/22.jpg"
  },
  {
    id: 8,
    name: "Meera Iyer",
    graduationYear: "2012",
    profession: "Robotics Researcher",
    achievement: "Holder of 12 autonomous systems patents",
    imageUrl: "https://randomuser.me/api/portraits/women/31.jpg"
  },
  {
    id: 9,
    name: "Sanjay Kulkarni",
    graduationYear: "1992",
    profession: "Energy Sector Executive",
    achievement: "CEO of GreenGrid Energy",
    imageUrl: "https://randomuser.me/api/portraits/men/55.jpg"
  },
  {
    id: 10,
    name: "Ananya Bhat",
    graduationYear: "2015",
    profession: "Social Entrepreneur",
    achievement: "Forbes 30 Under 30 for rural ed-tech",
    imageUrl: "https://randomuser.me/api/portraits/women/12.jpg"
  },
];

const FeaturedAlumni = () => {
  const [api, setApi] = React.useState<CarouselApi | null>(null);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  return (
    <section className="py-16 bg-white">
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
          <Button variant="outline" className="mt-4 md:mt-0 shrink-0">
            <Link to="/well-known-alumni" className="flex items-center">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
        </div>

        <Carousel
          setApi={setApi}
          opts={{ align: "start", slidesToScroll: 1 }}
          className="w-full"
        >
          <CarouselContent>
            {featuredAlumni.slice(0, 10).map((alumni) => (
              <CarouselItem key={alumni.id} className="md:basis-1/2 lg:basis-1/4">
                <Card className="overflow-hidden hover-lift h-full">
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
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-6 flex justify-center">
          <CarouselNavButtons onPrevious={scrollPrev} onNext={scrollNext} />
        </div>
      </div>
    </section>
  );
};

export default FeaturedAlumni;
