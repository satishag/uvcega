
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Event } from './types';
import EventTabContent from './EventTabContent';

interface EventsCalendarContentProps {
  events: Event[];
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  selectedDateEvents: Event[];
}

const EventsCalendarContent: React.FC<EventsCalendarContentProps> = ({ 
  events, 
  date, 
  setDate,
  selectedDateEvents
}) => {
  return (
    <div className="md:col-span-2">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <Card className="border-alumni-blue/20">
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="p-4"
                showOutsideDays
              />
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Tabs defaultValue="all">
            <TabsList className="grid grid-cols-4 mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="webinar">Webinars</TabsTrigger>
              <TabsTrigger value="networking">Networking</TabsTrigger>
              <TabsTrigger value="reunion">Reunions</TabsTrigger>
            </TabsList>
            
            <EventTabContent 
              events={selectedDateEvents} 
              value="all" 
            />
            
            <EventTabContent 
              events={selectedDateEvents} 
              value="webinar" 
              filter="webinar" 
            />
            
            <EventTabContent 
              events={selectedDateEvents} 
              value="networking" 
              filter="networking" 
            />
            
            <EventTabContent 
              events={selectedDateEvents} 
              value="reunion" 
              filter="reunion" 
            />
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default EventsCalendarContent;
