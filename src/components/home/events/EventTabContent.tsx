
import React from 'react';
import { TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Event, EventType } from './types';
import EventCard from './EventCard';
import NoEvents from './NoEvents';

interface EventTabContentProps {
  events: Event[];
  value: string;
  filter?: EventType;
}

const EventTabContent: React.FC<EventTabContentProps> = ({ events, value, filter }) => {
  const filteredEvents = filter 
    ? events.filter(event => event.type === filter)
    : events;

  return (
    <TabsContent value={value} className="space-y-4">
      {filteredEvents.length > 0 ? (
        filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))
      ) : (
        <NoEvents />
      )}
      
      <Button className="w-full bg-alumni-blue hover:bg-alumni-navy">
        View All Events
      </Button>
    </TabsContent>
  );
};

export default EventTabContent;
