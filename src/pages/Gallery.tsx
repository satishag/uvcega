
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { GalleryHorizontal } from 'lucide-react';

type PhotoCategory = 'college' | 'groups' | 'events' | 'all';

type Photo = {
  id: number;
  title: string;
  category: PhotoCategory;
  year: string;
  imageUrl: string;
  description: string;
};

const photos: Photo[] = [
  {
    id: 1,
    title: "Campus Main Building",
    category: "college",
    year: "2022",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "The iconic main administration building that has been the center of campus life for generations."
  },
  {
    id: 2,
    title: "Science Building",
    category: "college",
    year: "2021",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "The newly renovated science complex features state-of-the-art research facilities."
  },
  {
    id: 3,
    title: "Campus Library",
    category: "college",
    year: "2022",
    imageUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Our historic library has been the quiet haven for students since 1925."
  },
  {
    id: 4,
    title: "Class of 1998 Reunion",
    category: "groups",
    year: "2023",
    imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "The class of 1998 celebrating their 25th anniversary reunion on campus."
  },
  {
    id: 5,
    title: "Engineering Graduates",
    category: "groups",
    year: "2023",
    imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Engineering graduates from the class of 2023 celebrating their achievement."
  },
  {
    id: 6,
    title: "Alumni Basketball Team",
    category: "groups",
    year: "2022",
    imageUrl: "https://images.unsplash.com/photo-1567631643547-1b2bf1b78e05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Our alumni basketball team before their charity match against the current varsity team."
  },
  {
    id: 7,
    title: "Annual Gala Dinner",
    category: "events",
    year: "2023",
    imageUrl: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "The annual alumni gala dinner which raised over $100,000 for scholarships."
  },
  {
    id: 8,
    title: "Career Fair",
    category: "events",
    year: "2023",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Alumni returning to campus to recruit at the annual career fair."
  },
  {
    id: 9,
    title: "Homecoming Parade",
    category: "events",
    year: "2022",
    imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "The lively homecoming parade featuring alumni from across the decades."
  },
];

const Gallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openPhotoDialog = (photo: Photo) => {
    setSelectedPhoto(photo);
    setIsDialogOpen(true);
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-alumni-navy text-white pt-32 pb-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Photo Gallery</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Browse through our collection of memories, capturing the essence of campus life, reunions, and special events over the years.
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="all" className="space-y-8">
              <div className="flex justify-center">
                <TabsList>
                  <TabsTrigger value="all">All Photos</TabsTrigger>
                  <TabsTrigger value="college">Campus</TabsTrigger>
                  <TabsTrigger value="groups">Group Photos</TabsTrigger>
                  <TabsTrigger value="events">Events</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="all" className="animate-fade-in">
                <PhotoGrid 
                  photos={photos} 
                  onPhotoClick={openPhotoDialog} 
                />
              </TabsContent>
              
              <TabsContent value="college" className="animate-fade-in">
                <PhotoGrid 
                  photos={photos.filter(photo => photo.category === 'college')} 
                  onPhotoClick={openPhotoDialog} 
                />
              </TabsContent>
              
              <TabsContent value="groups" className="animate-fade-in">
                <PhotoGrid 
                  photos={photos.filter(photo => photo.category === 'groups')} 
                  onPhotoClick={openPhotoDialog} 
                />
              </TabsContent>
              
              <TabsContent value="events" className="animate-fade-in">
                <PhotoGrid 
                  photos={photos.filter(photo => photo.category === 'events')} 
                  onPhotoClick={openPhotoDialog} 
                />
              </TabsContent>
            </Tabs>

            {/* Photo submission callout */}
            <div className="mt-16 max-w-2xl mx-auto text-center bg-gray-50 p-8 rounded-lg">
              <GalleryHorizontal size={48} className="mx-auto mb-4 text-alumni-gold" />
              <h2 className="text-2xl font-bold text-alumni-navy mb-2">Have Photos to Share?</h2>
              <p className="text-gray-600 mb-6">
                Help us grow our alumni photo collection by submitting your own pictures from your time on campus or at alumni events.
              </p>
              <button className="bg-alumni-blue text-white px-6 py-3 rounded-md font-medium hover:bg-alumni-navy transition-colors">
                Submit Photos
              </button>
            </div>
          </div>
        </section>

        {/* Photo Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl p-0">
            {selectedPhoto && (
              <div>
                <div className="relative">
                  <img 
                    src={selectedPhoto.imageUrl} 
                    alt={selectedPhoto.title}
                    className="w-full object-contain max-h-[70vh]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-semibold text-alumni-navy">{selectedPhoto.title}</h3>
                    <span className="text-alumni-gold font-medium">{selectedPhoto.year}</span>
                  </div>
                  <p className="text-gray-600">{selectedPhoto.description}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </>
  );
};

// Photo Grid Component
const PhotoGrid = ({ 
  photos, 
  onPhotoClick 
}: { 
  photos: Photo[], 
  onPhotoClick: (photo: Photo) => void 
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {photos.map(photo => (
        <div 
          key={photo.id} 
          className="overflow-hidden rounded-lg shadow-md cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          onClick={() => onPhotoClick(photo)}
        >
          <div className="aspect-[4/3] relative overflow-hidden">
            <img 
              src={photo.imageUrl} 
              alt={photo.title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 flex flex-col justify-end p-4">
              <h3 className="text-white text-lg font-medium">{photo.title}</h3>
              <p className="text-white/80 text-sm">{photo.year}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;
