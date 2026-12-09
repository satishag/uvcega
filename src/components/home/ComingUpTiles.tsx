
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

type ComingUpEvent = {
  id: number;
  tag: string;
  date: string;
  title: string;
  description: string;
  image: string;
  link: string;
};

const comingUpEvents: ComingUpEvent[] = [
  {
    id: 1,
    tag: "Annual Meet",
    date: "January 18, 2027",
    title: "UVCEGA Annual Alumni Meet 2027",
    description: "Reconnect with your batchmates and professors at our flagship annual gathering on campus, complete with keynote talks, a cultural evening and dinner.",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/events/annual-meet-2027",
  },
  {
    id: 2,
    tag: "Workshop",
    date: "February 7, 2027",
    title: "Industry Connect: Career Workshop",
    description: "A hands-on workshop led by distinguished alumni covering industry trends, resume clinics and interview preparation for students and young professionals.",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/events/industry-connect-workshop",
  },
  {
    id: 3,
    tag: "Webinar",
    date: "March 14, 2027",
    title: "Tech Trends Webinar Series",
    description: "Join alumni experts from leading tech companies as they demystify careers in AI, cloud and semiconductors in this interactive webinar series.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    link: "/events/tech-trends-webinar",
  },
];

const ComingUpTiles = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-alumni-navy">
              Coming Up
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Don't miss what's next on our calendar — flagship meets, workshops and webinars
              hosted by and for the UVCEGA community.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {comingUpEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden hover-lift group border-0 shadow-md">
              <Link to={event.link} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-alumni-gold text-alumni-navy text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full shadow">
                    {event.tag}
                  </span>
                </div>
                <CardContent className="p-6">
                  <p className="flex items-center text-xs font-medium text-alumni-blue mb-2">
                    <CalendarDays size={14} className="mr-1.5" />
                    {event.date}
                  </p>
                  <h3 className="font-semibold text-xl text-alumni-navy mb-2 group-hover:text-alumni-blue transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4">
                    {event.description}
                  </p>
                  <span className="inline-flex items-center text-alumni-blue text-sm font-medium group-hover:gap-2 gap-1 transition-all">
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

export default ComingUpTiles;
