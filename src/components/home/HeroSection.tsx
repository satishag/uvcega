
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import CarouselNavButtons from './hero/CarouselNavButtons';

type Announcement = {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  link: string;
};

const announcements: Announcement[] = [
  {
    id: 1,
    title: "Annual Alumni Meet 2025",
    date: "June 15, 2025",
    excerpt: "Join us for our annual reunion and reconnect with your classmates and professors.",
    link: "/events/annual-meet-2025",
  },
  {
    id: 2,
    title: "New Scholarship Program",
    date: "May 8, 2025",
    excerpt: "Alumni Association announces new merit scholarships for underprivileged students.",
    link: "/initiatives/scholarships",
  },
  {
    id: 3,
    title: "Industry Connect Workshop",
    date: "April 30, 2025",
    excerpt: "Register for the exclusive workshop on industry trends led by our distinguished alumni.",
    link: "/events/industry-workshop",
  },
  {
    id: 4,
    title: "Building Inauguration",
    date: "April 15, 2025",
    excerpt: "Alumni-funded new research block to be inaugurated by the Education Minister.",
    link: "/news/building-inauguration",
  },
];

const sliderImages = [
  { id: 1, url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=600&q=80", title: "Alumni Reunion 2024" },
  { id: 2, url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=600&q=80", title: "Campus Memories" },
  { id: 3, url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=600&q=80", title: "Award Ceremony 2024" },
];

const HeroSection = () => {
  const [api, setApi] = React.useState<CarouselApi | null>(null);

  // Navigation handlers
  const scrollPrev = React.useCallback(() => {
    if (api) {
      api.scrollPrev();
    }
  }, [api]);

  const scrollNext = React.useCallback(() => {
    if (api) {
      api.scrollNext();
    }
  }, [api]);

  // Reference to the carousel navigation buttons
  const prevButtonRef = React.useRef<HTMLButtonElement>(null);
  const nextButtonRef = React.useRef<HTMLButtonElement>(null);

  return (
    <section className="relative bg-gradient-to-r from-alumni-navy to-alumni-blue">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">

          {/* Slider Section - 3/4 width */}
          <div className="md:col-span-3 order-2 md:order-1">
            <Carousel setApi={setApi} className="w-full">
              <CarouselContent>
                {sliderImages.map((image) => (
                  <CarouselItem key={image.id}>
                    <div className="relative h-[400px] md:h-[450px] w-full overflow-hidden rounded-lg">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 flex flex-col justify-end p-6">
                        <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
                          {image.title}
                        </h2>
                        <Button className="w-fit bg-alumni-gold text-black hover:bg-alumni-gold/90">
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute z-10 flex justify-between w-full top-1/2 transform -translate-y-1/2 px-4">
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-white/80 hover:bg-white shadow-md border border-gray-200"
                  onClick={scrollPrev}
                  ref={prevButtonRef}
                >
                  <ChevronLeft className="h-5 w-5 text-alumni-navy" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-white/80 hover:bg-white shadow-md border border-gray-200"
                  onClick={scrollNext}
                  ref={nextButtonRef}
                >
                  <ChevronRight className="h-5 w-5 text-alumni-navy" />
                </Button>
              </div>
              <div className="hidden">
                <CarouselPrevious className="carousel-prev" />
                <CarouselNext className="carousel-next" />
              </div>
            </Carousel>
            <div className="mt-4 flex justify-center">
              <CarouselNavButtons onPrevious={scrollPrev} onNext={scrollNext} />
            </div>
          </div>

          {/* Announcements Section - 1/4 width, shows 3 at a time; scrolls vertically when more */}
          <div className="md:col-span-1 order-1 md:order-2">
            <div className="bg-white rounded-lg shadow-md p-6 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-4 shrink-0">
                <h2 className="text-2xl font-bold text-alumni-navy">Announcements</h2>
                <Button variant="outline" size="sm" className="rounded-full h-8 px-3 text-xs bg-alumni-gold/10 border-alumni-gold/30 text-alumni-navy hover:bg-alumni-gold/20">
                  <Link to="/announcements" className="w-full flex items-center">
                    View all <ArrowRight size={14} className="ml-1" />
                  </Link>
                </Button>
              </div>
              {/* max-h fits exactly 3 items: 3 × 84px (title 24 + date 20 + clamped excerpt 40) + 2 × 25px separators */}
              <div className="max-h-[302px] overflow-y-auto thin-scrollbar pr-1">
                {announcements.map((announcement, index) => (
                  <React.Fragment key={announcement.id}>
                    <div className="group">
                      <Link to={announcement.link} className="block">
                        <h3 className="font-medium text-alumni-navy group-hover:text-alumni-blue transition-colors line-clamp-1">
                          {announcement.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-1 text-[10px]">{announcement.date}</p>
                        <p className="text-sm text-gray-600 line-clamp-2">{announcement.excerpt}</p>
                      </Link>
                    </div>
                    {index < announcements.length - 1 && (
                      <Separator className="my-3" />
                    )}
                  </React.Fragment>
                ))}
              </div>
              <Button variant="outline" className="mt-4 w-full shrink-0">
                <Link to="/announcements" className="w-full flex items-center justify-center">
                  All Announcements <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
