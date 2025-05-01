
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Plus, Edit, Trash, Search, FileImage } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

type Event = {
  id: number;
  title: string;
  date: Date;
  time: string;
  location: string;
  description: string;
  type: string;
  imageUrl?: string;
  link?: string;
  isPast?: boolean;
};

// Create mock upcoming events with dates from now forward
const createUpcomingEvents = (): Event[] => {
  const today = new Date();
  return [
    {
      id: 1,
      title: "Annual Alumni Meet",
      date: new Date(today.getFullYear(), today.getMonth() + 1, 15),
      time: "10:00 AM",
      location: "Main Campus Auditorium",
      description: "Join us for our annual alumni reunion event with keynote speakers and networking opportunities.",
      type: "reunion",
      imageUrl: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&h=400&q=80&w=700"
    },
    {
      id: 2,
      title: "Career Fair for Alumni",
      date: new Date(today.getFullYear(), today.getMonth() + 2, 5),
      time: "1:00 PM",
      location: "Business School Lobby",
      description: "Connect with top companies looking to recruit experienced professionals from our alumni network.",
      type: "career",
      imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&h=400&q=80&w=700"
    },
  ];
};

// Create mock past events
const createPastEvents = (): Event[] => {
  const today = new Date();
  return [
    {
      id: 3,
      title: "Homecoming Celebration",
      date: new Date(today.getFullYear(), today.getMonth() - 2, 10),
      time: "6:00 PM",
      location: "Campus Stadium",
      description: "A fun-filled evening celebrating our alma mater with alumni across generations.",
      type: "reunion",
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&h=400&q=80&w=700",
      isPast: true
    },
    {
      id: 4,
      title: "Alumni Speaker Series",
      date: new Date(today.getFullYear(), today.getMonth() - 1, 20),
      time: "5:30 PM",
      location: "Virtual Event",
      description: "Distinguished alumni share insights from their professional journeys.",
      type: "educational",
      link: "https://zoom.us/j/123456",
      isPast: true
    },
  ];
};

const Events = () => {
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>(createUpcomingEvents);
  const [pastEvents, setPastEvents] = useState<Event[]>(createPastEvents);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("upcoming");
  const { toast } = useToast();

  const initialFormState: Event = {
    id: 0,
    title: "",
    date: new Date(),
    time: "",
    location: "",
    description: "",
    type: "",
    imageUrl: "",
    link: "",
    isPast: false
  };
  
  const [formData, setFormData] = useState<Event>(initialFormState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setFormData({
        ...formData,
        date
      });
    }
  };

  const handleSubmit = () => {
    const now = new Date();
    const isPast = formData.date < now;
    const newEvent = {
      ...formData,
      isPast
    };
    
    if (formData.id > 0) {
      // Edit existing event
      if (isPast) {
        setPastEvents(pastEvents.map(e => e.id === formData.id ? newEvent : e));
      } else {
        setUpcomingEvents(upcomingEvents.map(e => e.id === formData.id ? newEvent : e));
      }
      toast({
        title: "Event updated",
        description: `"${formData.title}" has been updated.`,
      });
    } else {
      // Add new event
      const newEventWithId = {
        ...newEvent,
        id: Date.now()
      };
      if (isPast) {
        setPastEvents([newEventWithId, ...pastEvents]);
      } else {
        setUpcomingEvents([...upcomingEvents, newEventWithId]);
      }
      toast({
        title: "Event created",
        description: `"${formData.title}" has been added.`,
      });
    }
    
    setIsDialogOpen(false);
    setFormData(initialFormState);
    setEditingEvent(null);
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData(event);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number, isPast: boolean) => {
    if (isPast) {
      setPastEvents(pastEvents.filter(e => e.id !== id));
    } else {
      setUpcomingEvents(upcomingEvents.filter(e => e.id !== id));
    }
    
    toast({
      title: "Event deleted",
      description: "The event has been removed.",
      variant: "destructive",
    });
  };

  const filteredUpcomingEvents = upcomingEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPastEvents = pastEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold text-alumni-navy">Events Calendar</h2>
          <p className="text-gray-600">Manage upcoming and past events</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-alumni-blue hover:bg-alumni-navy">
              <Plus className="mr-2 h-4 w-4" /> Add Event
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[650px]">
            <DialogHeader>
              <DialogTitle>{editingEvent ? 'Edit Event' : 'Add New Event'}</DialogTitle>
              <DialogDescription>
                {editingEvent 
                  ? 'Edit the event details below and save your changes.' 
                  : 'Fill out the form below to create a new event.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
              <div className="grid gap-2">
                <Label htmlFor="title">Event Title</Label>
                <Input 
                  id="title" 
                  name="title" 
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter event title" 
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Event Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.date ? format(formData.date, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.date}
                        onSelect={handleDateChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="time">Time</Label>
                  <Input 
                    id="time" 
                    name="time" 
                    value={formData.time}
                    onChange={handleInputChange}
                    placeholder="e.g. 6:00 PM" 
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input 
                  id="location" 
                  name="location" 
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Enter event location" 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Event Type</Label>
                <Input 
                  id="type" 
                  name="type" 
                  value={formData.type}
                  onChange={handleInputChange}
                  placeholder="e.g. reunion, career, educational" 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  name="description" 
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter event description" 
                  rows={3}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="imageUrl">Event Image URL (Optional)</Label>
                <Input 
                  id="imageUrl" 
                  name="imageUrl" 
                  value={formData.imageUrl || ''}
                  onChange={handleInputChange}
                  placeholder="Enter image URL" 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="link">Event Link (Optional)</Label>
                <Input 
                  id="link" 
                  name="link" 
                  value={formData.link || ''}
                  onChange={handleInputChange}
                  placeholder="e.g. registration link or virtual meeting URL" 
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>
                {editingEvent ? 'Save Changes' : 'Add Event'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search events by title, description or location"
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="upcoming" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upcoming" className="space-y-4">
          {filteredUpcomingEvents.length > 0 ? (
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUpcomingEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          {event.imageUrl && (
                            <div className="h-10 w-16 rounded overflow-hidden">
                              <img 
                                src={event.imageUrl} 
                                alt={event.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          )}
                          <div>
                            {event.title}
                            <p className="text-xs text-gray-500 line-clamp-1">{event.description}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{format(event.date, 'MMM d, yyyy')}</div>
                        <div className="text-xs text-gray-500">{event.time}</div>
                      </TableCell>
                      <TableCell>{event.location}</TableCell>
                      <TableCell>
                        <span className="inline-block px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                          {event.type}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0" 
                            onClick={() => handleEdit(event)}
                          >
                            <Edit className="h-4 w-4 text-blue-600" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0" 
                            onClick={() => handleDelete(event.id, false)}
                          >
                            <Trash className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <p className="text-gray-500 mb-4">No upcoming events found.</p>
              <Button
                className="bg-alumni-blue hover:bg-alumni-navy"
                onClick={() => setIsDialogOpen(true)}
              >
                <Plus className="mr-2 h-4 w-4" /> Add Event
              </Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="past" className="space-y-4">
          {filteredPastEvents.length > 0 ? (
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPastEvents.map((event) => (
                    <TableRow key={event.id} className="opacity-80">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          {event.imageUrl && (
                            <div className="h-10 w-16 rounded overflow-hidden">
                              <img 
                                src={event.imageUrl} 
                                alt={event.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          )}
                          <div>
                            {event.title}
                            <p className="text-xs text-gray-500 line-clamp-1">{event.description}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{format(event.date, 'MMM d, yyyy')}</div>
                        <div className="text-xs text-gray-500">{event.time}</div>
                      </TableCell>
                      <TableCell>{event.location}</TableCell>
                      <TableCell>
                        <span className="inline-block px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">
                          {event.type}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0" 
                            onClick={() => handleEdit(event)}
                          >
                            <Edit className="h-4 w-4 text-blue-600" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0" 
                            onClick={() => handleDelete(event.id, true)}
                          >
                            <Trash className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <p className="text-gray-500">No past events found matching your search criteria.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Events;
