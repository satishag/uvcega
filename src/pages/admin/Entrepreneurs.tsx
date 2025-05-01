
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
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, Edit, Trash, Search } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

type Entrepreneur = {
  id: number;
  name: string;
  graduationYear: string;
  companyName: string;
  industry: string;
  description: string;
  achievements: string;
  website: string;
  imageUrl: string;
};

const initialEntrepreneurs: Entrepreneur[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    graduationYear: "2010",
    companyName: "EcoSolutions Inc.",
    industry: "Clean Technology",
    description: "EcoSolutions develops sustainable packaging alternatives to reduce plastic waste in consumer goods.",
    achievements: "Raised $5M in Series A funding, 2022 Sustainability Innovation Award winner",
    website: "https://ecosolutions-inc.com",
    imageUrl: "https://randomuser.me/api/portraits/women/23.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    graduationYear: "2008",
    companyName: "HealthTrack",
    industry: "Healthcare Technology",
    description: "HealthTrack's AI-powered platform helps patients manage chronic conditions through personalized care plans and remote monitoring.",
    achievements: "Featured in Forbes 30 Under 30, over 500,000 active users globally",
    website: "https://healthtrack.io",
    imageUrl: "https://randomuser.me/api/portraits/men/12.jpg"
  }
];

const Entrepreneurs = () => {
  const [entrepreneurs, setEntrepreneurs] = useState<Entrepreneur[]>(initialEntrepreneurs);
  const [editingEntrepreneur, setEditingEntrepreneur] = useState<Entrepreneur | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const initialFormState: Entrepreneur = {
    id: 0,
    name: "",
    graduationYear: "",
    companyName: "",
    industry: "",
    description: "",
    achievements: "",
    website: "",
    imageUrl: "https://randomuser.me/api/portraits/lego/1.jpg"
  };
  
  const [formData, setFormData] = useState<Entrepreneur>(initialFormState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = () => {
    if (formData.id > 0) {
      // Edit existing entrepreneur
      setEntrepreneurs(entrepreneurs.map(e => 
        e.id === formData.id ? formData : e
      ));
      toast({
        title: "Entrepreneur profile updated",
        description: `"${formData.name}" has been updated.`,
      });
    } else {
      // Add new entrepreneur
      const newEntrepreneur = {
        ...formData,
        id: Date.now()
      };
      setEntrepreneurs([...entrepreneurs, newEntrepreneur]);
      toast({
        title: "Entrepreneur profile created",
        description: `"${formData.name}" has been added.`,
      });
    }
    
    setIsDialogOpen(false);
    setFormData(initialFormState);
    setEditingEntrepreneur(null);
  };

  const handleEdit = (entrepreneur: Entrepreneur) => {
    setEditingEntrepreneur(entrepreneur);
    setFormData(entrepreneur);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setEntrepreneurs(entrepreneurs.filter(e => e.id !== id));
    toast({
      title: "Entrepreneur profile deleted",
      description: "The profile has been removed.",
      variant: "destructive",
    });
  };

  const filteredEntrepreneurs = entrepreneurs.filter(entrepreneur =>
    entrepreneur.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entrepreneur.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entrepreneur.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold text-alumni-navy">Entrepreneur Alumni</h2>
          <p className="text-gray-600">Manage profiles of alumni entrepreneurs</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-alumni-blue hover:bg-alumni-navy">
              <Plus className="mr-2 h-4 w-4" /> Add Entrepreneur
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[650px]">
            <DialogHeader>
              <DialogTitle>{editingEntrepreneur ? 'Edit Entrepreneur Profile' : 'Add New Entrepreneur'}</DialogTitle>
              <DialogDescription>
                {editingEntrepreneur 
                  ? 'Edit the entrepreneur profile details below and save your changes.' 
                  : 'Fill out the form below to create a new entrepreneur profile.'}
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
                    placeholder="e.g. 2010" 
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input 
                    id="companyName" 
                    name="companyName" 
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter company name" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="industry">Industry</Label>
                  <Input 
                    id="industry" 
                    name="industry" 
                    value={formData.industry}
                    onChange={handleInputChange}
                    placeholder="e.g. Technology, Healthcare" 
                  />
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
                <Label htmlFor="description">Company Description</Label>
                <Textarea 
                  id="description" 
                  name="description" 
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the company and its mission" 
                  rows={3}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="achievements">Key Achievements</Label>
                <Textarea 
                  id="achievements" 
                  name="achievements" 
                  value={formData.achievements}
                  onChange={handleInputChange}
                  placeholder="Notable accomplishments, awards, milestones" 
                  rows={2}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="website">Company Website</Label>
                <Input 
                  id="website" 
                  name="website" 
                  value={formData.website}
                  onChange={handleInputChange}
                  placeholder="https://example.com" 
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>
                {editingEntrepreneur ? 'Save Changes' : 'Add Entrepreneur'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search by name, company or industry"
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredEntrepreneurs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEntrepreneurs.map((entrepreneur) => (
            <Card key={entrepreneur.id}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={entrepreneur.imageUrl} />
                    <AvatarFallback>{entrepreneur.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-alumni-navy">{entrepreneur.name}</h3>
                    <p className="text-sm text-gray-500">Class of {entrepreneur.graduationYear}</p>
                  </div>
                </div>
                
                <div className="mt-4 space-y-3">
                  <div>
                    <h4 className="font-medium text-alumni-blue">{entrepreneur.companyName}</h4>
                    <p className="text-sm text-alumni-gold">{entrepreneur.industry}</p>
                  </div>
                  
                  <p className="text-sm text-gray-600">{entrepreneur.description}</p>
                  
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">ACHIEVEMENTS</p>
                    <p className="text-sm text-gray-700">{entrepreneur.achievements}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-1">WEBSITE</p>
                    <a href={entrepreneur.website} target="_blank" rel="noopener noreferrer" 
                      className="text-sm text-alumni-blue hover:underline">
                      {entrepreneur.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8"
                    onClick={() => handleEdit(entrepreneur)}
                  >
                    <Edit className="h-3 w-3 mr-1" /> Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => handleDelete(entrepreneur.id)}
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
          <p className="text-gray-500 mb-4">No entrepreneur profiles found.</p>
          <Button
            className="bg-alumni-blue hover:bg-alumni-navy"
            onClick={() => setIsDialogOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" /> Add Entrepreneur Profile
          </Button>
        </div>
      )}
    </div>
  );
};

export default Entrepreneurs;
