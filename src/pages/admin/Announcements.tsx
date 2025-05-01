
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Plus, Edit, Trash } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

type Announcement = {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  link: string;
  isActive: boolean;
};

const mockAnnouncements: Announcement[] = [
  {
    id: 1,
    title: "Annual Alumni Meet 2025",
    date: "June 15, 2025",
    excerpt: "Join us for our annual reunion and reconnect with your classmates and professors.",
    link: "/events/annual-meet-2025",
    isActive: true
  },
  {
    id: 2,
    title: "New Scholarship Program",
    date: "May 8, 2025",
    excerpt: "Alumni Association announces new merit scholarships for underprivileged students.",
    link: "/initiatives/scholarships",
    isActive: true
  },
  {
    id: 3,
    title: "Industry Connect Workshop",
    date: "April 30, 2025",
    excerpt: "Register for the exclusive workshop on industry trends led by our distinguished alumni.",
    link: "/events/industry-workshop",
    isActive: true
  },
  {
    id: 4,
    title: "Building Inauguration",
    date: "April 15, 2025",
    excerpt: "Alumni-funded new research block to be inaugurated by the Education Minister.",
    link: "/news/building-inauguration",
    isActive: true
  },
];

const Announcements = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const initialFormState = {
    id: 0,
    title: "",
    date: "",
    excerpt: "",
    link: "",
    isActive: true
  };
  
  const [formData, setFormData] = useState<Announcement>(initialFormState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = () => {
    if (formData.id > 0) {
      // Edit existing announcement
      setAnnouncements(announcements.map(a => 
        a.id === formData.id ? formData : a
      ));
      toast({
        title: "Announcement updated",
        description: `"${formData.title}" has been updated.`,
      });
    } else {
      // Add new announcement
      const newAnnouncement = {
        ...formData,
        id: Date.now()
      };
      setAnnouncements([newAnnouncement, ...announcements]);
      toast({
        title: "Announcement created",
        description: `"${formData.title}" has been added.`,
      });
    }
    
    setIsDialogOpen(false);
    setFormData(initialFormState);
    setEditingAnnouncement(null);
  };

  const handleEdit = (announcement: Announcement) => {
    setEditingAnnouncement(announcement);
    setFormData(announcement);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
    toast({
      title: "Announcement deleted",
      description: "The announcement has been removed.",
      variant: "destructive",
    });
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setFormData(initialFormState);
    setEditingAnnouncement(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-alumni-navy">Announcements</h2>
          <p className="text-gray-600">Manage announcements displayed on the homepage</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-alumni-blue hover:bg-alumni-navy">
              <Plus className="mr-2 h-4 w-4" /> Add Announcement
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>{editingAnnouncement ? 'Edit Announcement' : 'Add New Announcement'}</DialogTitle>
              <DialogDescription>
                {editingAnnouncement 
                  ? 'Edit the announcement details below and save your changes.' 
                  : 'Fill out the form below to create a new announcement.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input 
                  id="title" 
                  name="title" 
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter announcement title" 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="date">Date</Label>
                <Input 
                  id="date" 
                  name="date" 
                  value={formData.date}
                  onChange={handleInputChange}
                  placeholder="e.g. June 15, 2025" 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea 
                  id="excerpt" 
                  name="excerpt" 
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  placeholder="Brief description of the announcement" 
                  rows={3}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="link">Link</Label>
                <Input 
                  id="link" 
                  name="link" 
                  value={formData.link}
                  onChange={handleInputChange}
                  placeholder="e.g. /events/annual-meet-2025" 
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handleDialogClose}>Cancel</Button>
              <Button onClick={handleSubmit}>
                {editingAnnouncement ? 'Save Changes' : 'Add Announcement'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 font-medium text-gray-500 border-b">
          <div className="col-span-3">Title</div>
          <div className="col-span-2">Date</div>
          <div className="col-span-5">Excerpt</div>
          <div className="col-span-2">Actions</div>
        </div>
        
        {announcements.map((announcement) => (
          <div key={announcement.id} className="grid grid-cols-12 gap-4 p-4 border-b hover:bg-gray-50">
            <div className="col-span-3 font-medium">{announcement.title}</div>
            <div className="col-span-2 text-gray-600">{announcement.date}</div>
            <div className="col-span-5 text-gray-600 truncate">{announcement.excerpt}</div>
            <div className="col-span-2 flex space-x-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => handleEdit(announcement)}
              >
                <Edit className="h-4 w-4 text-blue-600" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => handleDelete(announcement.id)}
              >
                <Trash className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          </div>
        ))}
        
        {announcements.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-gray-500">No announcements found.</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => setIsDialogOpen(true)}
            >
              Add your first announcement
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;
