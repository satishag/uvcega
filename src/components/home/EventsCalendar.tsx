
import React from 'react';
import { upcomingEvents, pastEventImages } from './events/eventData';
import EventsCalendarContent from './events/EventsCalendarContent';
import PastEventsCarousel from './events/PastEventsCarousel';

const EventsCalendar = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  // Filter events for the selected date
  const selectedDateEvents = React.useMemo(() => {
    if (!date) return [];
    return upcomingEvents.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  }, [date]);
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-alumni-navy mb-4">
          Upcoming Events
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Stay connected with the alumni community through our events. Join us for networking, 
          professional development, and social gatherings throughout the year.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Upcoming Events Calendar - 2/3 width */}
          <EventsCalendarContent 
            events={upcomingEvents} 
            date={date} 
            setDate={setDate}
            selectedDateEvents={selectedDateEvents}
          />
          
          {/* Past Events Carousel - 1/3 width */}
          <div className="md:col-span-1">
            <PastEventsCarousel events={pastEventImages} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsCalendar;
