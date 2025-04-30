
import { Event, PastEventImage } from './types';

export const upcomingEvents: Event[] = [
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

export const pastEventImages: PastEventImage[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    title: "Homecoming 2024",
    date: "March 12, 2024"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    title: "Career Fair 2024",
    date: "February 8, 2024"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    title: "Leadership Summit",
    date: "January 15, 2024"
  }
];
