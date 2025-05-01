
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Users, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  const stats = [
    {
      title: 'Announcements',
      value: '12',
      description: 'Active announcements',
      icon: <MessageSquare className="h-8 w-8 text-alumni-blue/70" />,
      color: 'bg-blue-50',
    },
    {
      title: 'Notable Alumni',
      value: '48',
      description: 'Profiles in database',
      icon: <Users className="h-8 w-8 text-alumni-gold/70" />,
      color: 'bg-amber-50',
    },
    {
      title: 'Entrepreneurs',
      value: '26',
      description: 'Registered businesses',
      icon: <User className="h-8 w-8 text-green-500/70" />,
      color: 'bg-green-50',
    },
    {
      title: 'Events',
      value: '8',
      description: 'Upcoming events',
      icon: <Calendar className="h-8 w-8 text-purple-500/70" />,
      color: 'bg-purple-50',
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-alumni-navy">Welcome to the Admin Dashboard</h2>
      <p className="text-gray-600">Manage your alumni association website from here.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {stats.map((stat, index) => (
          <Card key={index} className="border-none shadow-sm">
            <CardHeader className={`${stat.color} rounded-t-lg pt-6 pb-2`}>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">{stat.title}</CardTitle>
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <CardDescription>{stat.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button className="bg-alumni-blue text-white hover:bg-alumni-blue/90">
                Add Announcement
              </Button>
              <Button className="bg-alumni-gold text-black hover:bg-alumni-gold/90">
                Add Alumni
              </Button>
              <Button className="bg-green-500 text-white hover:bg-green-500/90">
                Add Entrepreneur
              </Button>
              <Button className="bg-purple-500 text-white hover:bg-purple-500/90">
                Add Event
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Recently Updated</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Annual Alumni Meet 2025</p>
                  <p className="text-sm text-gray-500">Announcement</p>
                </div>
                <span className="text-xs text-gray-500">2 days ago</span>
              </li>
              <li className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Dr. Maria Rodriguez</p>
                  <p className="text-sm text-gray-500">Notable Alumni</p>
                </div>
                <span className="text-xs text-gray-500">5 days ago</span>
              </li>
              <li className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">Industry Connect Workshop</p>
                  <p className="text-sm text-gray-500">Event</p>
                </div>
                <span className="text-xs text-gray-500">1 week ago</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
