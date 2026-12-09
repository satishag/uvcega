
import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, MapPin, Network, Briefcase, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { upcomingEvents, pastEventImages } from './events/eventData';
import PastEventsCarousel from './events/PastEventsCarousel';

type Benefit = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
};

const benefits: Benefit[] = [
  {
    id: 1,
    title: "Exclusive Networking",
    description:
      "Connect with 2500+ fellow alumni across the globe through city chapters, mixers, and the members directory — opening doors to friendships and opportunities that last a lifetime.",
    icon: <Network className="h-6 w-6" />,
  },
  {
    id: 2,
    title: "Career Growth & Mentorship",
    description:
      "Get paired with senior alumni mentors, access member-only job boards, and join skill-building workshops that help you advance at every stage of your career.",
    icon: <Briefcase className="h-6 w-6" />,
  },
  {
    id: 3,
    title: "Give Back to Campus",
    description:
      "Contribute directly to scholarships, R&D labs and student programs — and see first-hand how your support shapes the next generation of UVCE engineers.",
    icon: <HeartHandshake className="h-6 w-6" />,
  },
];

const BenefitsAndEvents = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {/* Benefits - 2/3 width */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold text-alumni-navy mb-4">
              Benefits to UVCEGA Members
            </h2>
            <p className="text-gray-600 max-w-2xl mb-10">
              Membership is more than a card — it's a lifetime of connection, growth and
              contribution to the community that shaped you.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit) => (
                <div
                  key={benefit.id}
                  className="flex items-start gap-5 bg-white rounded-lg shadow-sm p-6 hover-lift"
                >
                  <div className="shrink-0 h-12 w-12 rounded-full bg-alumni-gold/15 text-alumni-blue flex items-center justify-center">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-alumni-navy mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="mt-8 bg-alumni-gold text-alumni-navy hover:bg-alumni-gold/90">
              <Link to="/about" className="flex items-center">
                Become a Member <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>

          {/* Upcoming Events scroller + Past Events carousel - 1/3 width */}
          <div className="lg:col-span-1 flex flex-col gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-4 shrink-0">
                <h2 className="text-2xl font-bold text-alumni-navy">Upcoming Events</h2>
                <Button variant="outline" size="sm" className="rounded-full h-8 px-3 text-xs bg-alumni-gold/10 border-alumni-gold/30 text-alumni-navy hover:bg-alumni-gold/20">
                  <Link to="/events" className="w-full flex items-center">
                    View all <ArrowRight size={14} className="ml-1" />
                  </Link>
                </Button>
              </div>
              {/* max-h fits exactly 3 items: 3 × 48px (date-badge row) + 2 × 25px separators */}
              <div className="max-h-[194px] overflow-y-auto thin-scrollbar pr-1">
                {upcomingEvents.map((event, index) => (
                  <React.Fragment key={event.id}>
                    <div className="group">
                      <Link to="/events" className="block">
                        <div className="flex items-start gap-3">
                          <div className="shrink-0 w-12 h-12 rounded-md bg-alumni-navy text-white flex flex-col items-center justify-center">
                            <span className="text-sm font-bold leading-none">
                              {event.date.getDate()}
                            </span>
                            <span className="text-[10px] uppercase mt-0.5">
                              {event.date.toLocaleDateString('en-US', { month: 'short' })}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-medium text-alumni-navy group-hover:text-alumni-blue transition-colors leading-snug line-clamp-1">
                              {event.title}
                            </h3>
                            <p className="flex items-center text-xs text-gray-500 mt-1">
                              <MapPin size={12} className="mr-1 shrink-0" />
                              <span className="truncate">{event.location}</span>
                            </p>
                          </div>
                        </div>
                      </Link>
                    </div>
                    {index < upcomingEvents.length - 1 && (
                      <Separator className="my-3" />
                    )}
                  </React.Fragment>
                ))}
              </div>

            </div>

            {/* Past Events - one image at a time */}
            <PastEventsCarousel events={pastEventImages} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsAndEvents;
