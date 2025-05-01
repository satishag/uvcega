
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, Edit, Trash, Search } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

type NotableAlumni = {
  id: number;
  name: string;
  graduationYear: string;
  field: string;
  achievements: string[];
  bio: string;
  imageUrl: string;
  category: 'science' | 'business' | 'arts' | 'public-service' | 'sports';
};

const initialAlumni: NotableAlumni[] = [
  {
    id: 1,
    name: "Dr. Maria Rodriguez",
    graduationYear: "1985",
    field: "Medicine & Research",
    achievements: [
      "Nobel Prize in Medicine (2015)",
      "Breakthrough discovery in cancer treatment",
      "Published over 200 research papers"
    ],
    bio: "Dr. Rodriguez's groundbreaking research in immunotherapy has revolutionized cancer treatment approaches worldwide. After graduating with honors, she pursued her Ph.D at Harvard and has since led major research initiatives at prestigious institutions.",
    imageUrl: "https://randomuser.me/api/portraits/women/54.jpg",
    category: 'science'
  },
  {
    id: 2,
    name: "James Chen",
    graduationYear: "1992",
    field: "Technology & Business",
    achievements: [
      "Founder of GlobalTech Solutions",
      "Fortune 500 CEO",
      "Philanthropist with $100M in educational donations"
    ],
    bio: "Starting with a simple idea in his dorm room, James built one of the world's leading technology companies. His innovations in cloud computing have transformed how businesses operate globally. He remains dedicated to giving back to his alma mater.",
    imageUrl: "https://randomuser.me/api/portraits/men/42.jpg",
    category: 'business'
  },
];

const NotableAlumni = () => {
  const [alumni, setAlumni] = useState<NotableAlumni[]>(initialAlumni);
  const [editingAlumni, setEditingAlumni] = useState<NotableAlumni | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const initialFormState: NotableAlumni = {
    id: 0,
    name: "",
    graduationYear: "",
    field: "",
    achievements: ["", "", ""],
    bio: "",
    imageUrl: "https://randomuser.me/api/portraits/lego/1.jpg",
    category: 'science'
  };
  
  const [formData, setFormData] = useState<NotableAlumni>(initialFormState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAchievementChange = (index: number, value: string) => {
    const newAchievements = [...formData.achievements];
    newAchievements[index] = value;
    setFormData({
      ...formData,
      achievements: newAchievements
    });
  };

  const handleCategoryChange = (value: string) => {
    setFormData({
      ...formData,
      category: value as NotableAlumni['category']
    });
  };

  const handleSubmit = () => {
    if (formData.id > 0) {
      // Edit existing alumni
      setAlumni(alumni.map(a => 
        a.id === formData.id ? formData : a
      ));
      toast({
        title: "Alumni profile updated",
        description: `"${formData.name}" has been updated.`,
      });
    } else {
      // Add new alumni
      const newAlumni = {
        ...formData,
        id: Date.now()
      };
      setAlumni([...alumni, newAlumni]);
      toast({
        title: "Alumni profile created",
        description: `"${formData.name}" has been added.`,
      });
    }
    
    setIsDialogOpen(false);
    setFormData(initialFormState);
    setEditingAlumni(null);
  };

  const handleEdit = (alumnus: NotableAlumni) => {
    setEditingAlumni(alumnus);
    setFormData(alumnus);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setAlumni(alumni.filter(a => a.id !== id));
    toast({
      title: "Alumni profile deleted",
      description: "The profile has been removed.",
      variant: "destructive",
    });
  };

  const filteredAlumni = alumni.filter(alumnus => {
    const matchesSearch = alumnus.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         alumnus.field.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || alumnus.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold text-alumni-navy">Notable Alumni</h2>
          <p className="text-gray-600">Manage profiles of distinguished alumni</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-alumni-blue hover:bg-alumni-navy">
              <Plus className="mr-2 h-4 w-4" /> Add Alumni Profile
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[650px]">
            <DialogHeader>
              <DialogTitle>{editingAlumni ? 'Edit Alumni Profile' : 'Add New Alumni Profile'}</DialogTitle>
              <DialogDescription>
                {editingAlumni 
                  ? 'Edit the alumni profile details below and save your changes.' 
                  : 'Fill out the form below to create a new alumni profile.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="graduationYear">Graduation Year</Label>
                  <Input 
                    id="graduationYear" 
                    name="graduationYear" 
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    placeholder="e.g. 1995" 
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="field">Professional Field</Label>
                  <Input 
                    id="field" 
                    name="field" 
                    value={formData.field}
                    onChange={handleInputChange}
                    placeholder="e.g. Medicine & Research" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={handleCategoryChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="science">Science & Technology</SelectItem>
                      <SelectItem value="business">Business & Economy</SelectItem>
                      <SelectItem value="arts">Arts & Entertainment</SelectItem>
                      <SelectItem value="public-service">Public Service</SelectItem>
                      <SelectItem value="sports">Sports & Athletics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="imageUrl">Profile Image URL</Label>
                <div className="flex gap-4 items-center">
                  <Input 
                    id="imageUrl" 
                    name="imageUrl" 
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    placeholder="Enter image URL" 
                  />
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={formData.imageUrl} />
                    <AvatarFallback>{formData.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bio">Biography</Label>
                <Textarea 
                  id="bio" 
                  name="bio" 
                  value={formData.bio}
                  onChange={handleInputChange}
                  placeholder="Enter a brief biography" 
                  rows={4}
                />
              </div>
              <div className="grid gap-2">
                <Label>Key Achievements (up to 3)</Label>
                <div className="space-y-2">
                  {formData.achievements.map((achievement, index) => (
                    <Input 
                      key={index}
                      value={achievement}
                      onChange={(e) => handleAchievementChange(index, e.target.value)}
                      placeholder={`Achievement ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>
                {editingAlumni ? 'Save Changes' : 'Add Alumni Profile'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by name or field"
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="science">Science & Technology</SelectItem>
              <SelectItem value="business">Business & Economy</SelectItem>
              <SelectItem value="arts">Arts & Entertainment</SelectItem>
              <SelectItem value="public-service">Public Service</SelectItem>
              <SelectItem value="sports">Sports & Athletics</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredAlumni.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlumni.map((alumnus) => (
            <Card key={alumnus.id} className="overflow-hidden">
              <div className="relative h-48">
                <img 
                  src={alumnus.imageUrl} 
                  alt={alumnus.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <div>
                    <h3 className="text-white font-semibold text-lg">{alumnus.name}</h3>
                    <p className="text-white/80 text-sm">Class of {alumnus.graduationYear}</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="text-alumni-gold font-medium text-sm mb-2">{alumnus.field}</div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{alumnus.bio}</p>
                
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8"
                    onClick={() => handleEdit(alumnus)}
                  >
                    <Edit className="h-3 w-3 mr-1" /> Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => handleDelete(alumnus.id)}
                  >
                    <Trash className="h-3 w-3 mr-1" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-gray-500 mb-4">No alumni profiles found.</p>
          <Button
            className="bg-alumni-blue hover:bg-alumni-navy"
            onClick={() => setIsDialogOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" /> Add Alumni Profile
          </Button>
        </div>
      )}
    </div>
  );
};

export default NotableAlumni;
