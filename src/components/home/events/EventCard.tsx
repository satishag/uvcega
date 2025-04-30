
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Event } from './types';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg text-alumni-navy">{event.title}</h3>
            <p className="text-gray-500">
              {event.date.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric'
              })}
            </p>
            <p className="text-gray-600 flex items-center mt-1">
              <span className="text-alumni-blue">{event.location}</span>
            </p>
          </div>
          <span className="inline-block px-3 py-1 text-xs rounded-full bg-alumni-gold/20 text-alumni-blue">
            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default EventCard;
