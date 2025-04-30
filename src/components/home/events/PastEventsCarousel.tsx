
import React from 'react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PastEventImage } from './types';
import { useCarousel } from '@/components/ui/carousel';

interface PastEventsCarouselProps {
  events: PastEventImage[];
}

const PastEventsCarousel: React.FC<PastEventsCarouselProps> = ({ events }) => {
  const [api, setApi] = React.useState<ReturnType<typeof useCarousel>['api'] | null>(null);
  
  // Navigation handlers
  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  return (
    <div className="bg-gray-50 rounded-lg p-6 h-full">
      <h3 className="text-xl font-bold text-alumni-navy mb-4">Past Events</h3>
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {events.map((event) => (
            <CarouselItem key={event.id}>
              <div className="overflow-hidden rounded-lg shadow-md">
                <div className="relative">
                  <img 
                    src={event.url} 
                    alt={event.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <h4 className="text-white font-medium">{event.title}</h4>
                    <p className="text-white/80 text-sm">{event.date}</p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex justify-center mt-4 space-x-2">
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full h-8 w-8 bg-white"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full h-8 w-8 bg-white"
            onClick={scrollNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </Carousel>
      <Button className="w-full mt-4 bg-alumni-blue/80 hover:bg-alumni-blue">
        Browse All Past Events
      </Button>
    </div>
  );
};

export default PastEventsCarousel;
