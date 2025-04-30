
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Event = {
  id: number;
  title: string;
  date: Date;
  location: string;
  type: 'webinar' | 'networking' | 'reunion' | 'workshop';
};

const upcomingEvents: Event[] = [
  {
    id: 1,
    title: "Annual Golf Tournament",
    date: new Date(2025, 4, 15),
    location: "University Golf Course",
    type: "networking"
  },
  {
    id: 2,
    title: "Class of 2015 Reunion",
    date: new Date(2025, 4, 22),
    location: "Alumni Hall",
    type: "reunion"
  },
  {
    id: 3,
    title: "Career Development Workshop",
    date: new Date(2025, 5, 5),
    location: "Virtual Meeting",
    type: "workshop"
  },
  {
    id: 4,
    title: "Tech Trends Webinar",
    date: new Date(2025, 5, 12),
    location: "Virtual Meeting",
    type: "webinar"
  },
  {
    id: 5,
    title: "Alumni Networking Mixer",
    date: new Date(2025, 5, 18),
    location: "Downtown Conference Center",
    type: "networking"
  },
];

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
              
              <TabsContent value="all" className="space-y-4">
                {selectedDateEvents.length > 0 ? (
                  selectedDateEvents.map(event => (
                    <Card key={event.id} className="hover-lift">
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
                  ))
                ) : (
                  <div className="text-center py-6 bg-gray-50 rounded-lg">
                    <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No events</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      No events scheduled for this date.
                    </p>
                  </div>
                )}
                
                <Button className="w-full bg-alumni-blue hover:bg-alumni-navy">
                  View All Events
                </Button>
              </TabsContent>
              
              {/* Render similar content for other tabs */}
              <TabsContent value="webinar" className="space-y-4">
                {selectedDateEvents
                  .filter(event => event.type === 'webinar')
                  .map(event => (
                    <Card key={event.id} className="hover-lift">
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
                            Webinar
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>
              
              <TabsContent value="networking" className="space-y-4">
                {selectedDateEvents
                  .filter(event => event.type === 'networking')
                  .map(event => (
                    <Card key={event.id} className="hover-lift">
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
                            Networking
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>
              
              <TabsContent value="reunion" className="space-y-4">
                {selectedDateEvents
                  .filter(event => event.type === 'reunion')
                  .map(event => (
                    <Card key={event.id} className="hover-lift">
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
                            Reunion
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsCalendar;
