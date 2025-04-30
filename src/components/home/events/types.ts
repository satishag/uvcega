
export type EventType = 'webinar' | 'networking' | 'reunion' | 'workshop';

export type Event = {
  id: number;
  title: string;
  date: Date;
  location: string;
  type: EventType;
};

export type PastEventImage = {
  id: number;
  url: string;
  title: string;
  date: string;
};
