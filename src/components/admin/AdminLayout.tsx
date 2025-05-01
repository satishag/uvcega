
import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  LogOut,
  MessageSquare,
  Users,
  User,
  LayoutDashboard,
  Menu,
  Save,
  Send,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  
  const navItems = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      name: 'Announcements',
      path: '/admin/announcements',
      icon: <MessageSquare className="h-5 w-5" />,
    },
    {
      name: 'Notable Alumni',
      path: '/admin/alumni',
      icon: <Users className="h-5 w-5" />,
    },
    {
      name: 'Entrepreneurs',
      path: '/admin/entrepreneurs',
      icon: <User className="h-5 w-5" />,
    },
    {
      name: 'Events',
      path: '/admin/events',
      icon: <Calendar className="h-5 w-5" />,
    },
  ];
  
  const handleSave = () => {
    // For demo purposes, we'll just show a toast notification
    toast({
      title: "Data saved",
      description: "Your changes have been saved successfully.",
      duration: 3000,
    });
  };

  const handlePublish = () => {
    // For demo purposes, we'll just show a toast notification
    toast({
      title: "Changes published",
      description: "Your changes are now live on the website.",
      duration: 3000,
    });
  };
  
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`bg-alumni-navy text-white h-full transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-16'
        } fixed left-0 top-0 z-30`}
      >
        <div className="flex justify-between items-center p-4">
          {sidebarOpen && (
            <span className="font-bold text-xl">Admin Panel</span>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-alumni-blue/20 text-white"
          >
            {sidebarOpen ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </Button>
        </div>
        
        <div className="px-2 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center px-4 py-3 mb-2 rounded-lg
                ${isActive ? 'bg-alumni-blue text-white' : 'text-gray-200 hover:bg-alumni-blue/20'}
                transition-all duration-200
              `}
            >
              <span className="mr-3">{item.icon}</span>
              {sidebarOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Button
            variant="ghost"
            className="w-full justify-start text-white hover:bg-alumni-blue/20"
            onClick={logout}
          >
            <LogOut className="mr-2 h-5 w-5" />
            {sidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <div className={`flex-1 transition-all duration-300 ${
        sidebarOpen ? 'ml-64' : 'ml-16'
      }`}>
        {/* Header */}
        <header className="bg-white shadow-sm h-16 flex items-center px-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden mr-2"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-alumni-navy">Admin Dashboard</h1>
          </div>
          
          {/* Save and Publish buttons */}
          <div className="flex items-center gap-3 mr-4">
            <Button 
              onClick={handleSave} 
              variant="outline" 
              className="border-alumni-blue text-alumni-blue hover:bg-alumni-blue/10"
            >
              <Save className="mr-2 h-4 w-4" /> Save
            </Button>
            <Button 
              onClick={handlePublish}
              className="bg-alumni-gold text-black hover:bg-alumni-gold/90"
            >
              <Send className="mr-2 h-4 w-4" /> Publish
            </Button>
          </div>
          
          <div className="flex items-center">
            {user && (
              <div className="text-right">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            )}
          </div>
        </header>
        
        {/* Page content */}
        <main className="p-6 bg-gray-50 min-h-[calc(100vh-64px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
