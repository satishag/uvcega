
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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

const notableAlumni: NotableAlumni[] = [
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
  {
    id: 3,
    name: "Sophia Lee",
    graduationYear: "2001",
    field: "Film & Entertainment",
    achievements: [
      "Academy Award-winning Director",
      "Golden Globe recipient",
      "Founded independent film studio supporting diverse voices"
    ],
    bio: "Sophia's unique visual storytelling style has earned her international acclaim. Her films tackle complex social issues while captivating audiences worldwide. She credits her university film studies program for nurturing her creative vision.",
    imageUrl: "https://randomuser.me/api/portraits/women/33.jpg",
    category: 'arts'
  },
  {
    id: 4,
    name: "Ambassador Michael Johnson",
    graduationYear: "1978",
    field: "International Relations",
    achievements: [
      "United Nations Special Envoy",
      "Negotiated peace accords in conflict regions",
      "Author of best-selling foreign policy books"
    ],
    bio: "Ambassador Johnson's diplomatic career spans over four decades, during which he has represented his country in critical negotiations and peace processes. His expertise in conflict resolution has made him a respected voice in international relations.",
    imageUrl: "https://randomuser.me/api/portraits/men/22.jpg",
    category: 'public-service'
  },
  {
    id: 5,
    name: "Elena Martinez",
    graduationYear: "2008",
    field: "Professional Athletics",
    achievements: [
      "Olympic Gold Medalist",
      "World champion in tennis",
      "Sports ambassador promoting youth athletics"
    ],
    bio: "Elena's determination and athletic prowess have made her one of the most celebrated tennis players of her generation. Beyond her professional achievements, she has established foundations to bring sports opportunities to underserved communities.",
    imageUrl: "https://randomuser.me/api/portraits/women/29.jpg",
    category: 'sports'
  },
  {
    id: 6,
    name: "Dr. Samuel Wong",
    graduationYear: "1995",
    field: "Environmental Science",
    achievements: [
      "Pioneer in sustainable energy technologies",
      "Environmental Policy Advisor to multiple governments",
      "Developed innovative carbon capture methods"
    ],
    bio: "Dr. Wong's research has been instrumental in advancing sustainable technologies and shaping environmental policies worldwide. His work bridges scientific innovation with practical implementation strategies for addressing climate change.",
    imageUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    category: 'science'
  },
  {
    id: 7,
    name: "Rebecca Taylor",
    graduationYear: "1989",
    field: "Finance & Philanthropy",
    achievements: [
      "Wall Street pioneer",
      "Created economic opportunities for women globally",
      "Founded major microfinance initiative"
    ],
    bio: "Rebecca broke barriers in the male-dominated world of finance before establishing one of the world's largest microfinance organizations. Her economic empowerment initiatives have helped millions of women entrepreneurs in developing countries.",
    imageUrl: "https://randomuser.me/api/portraits/women/45.jpg",
    category: 'business'
  },
  {
    id: 8,
    name: "Thomas Williams",
    graduationYear: "1983",
    field: "Literature & Education",
    achievements: [
      "Pulitzer Prize winning author",
      "National Book Award recipient",
      "Established literacy programs in underprivileged areas"
    ],
    bio: "Thomas's novels have been translated into over 50 languages and are studied in literature courses worldwide. His writing explores themes of identity, belonging, and social justice, inspired by his experiences at the university.",
    imageUrl: "https://randomuser.me/api/portraits/men/67.jpg",
    category: 'arts'
  },
  {
    id: 9,
    name: "Justice Amara Okafor",
    graduationYear: "1976",
    field: "Law & Judiciary",
    achievements: [
      "Supreme Court Justice",
      "Constitutional law scholar",
      "Champion for equal justice initiatives"
    ],
    bio: "Justice Okafor's legal career has been defined by her unwavering commitment to constitutional principles and equal justice. Her landmark opinions have shaped legal precedents on civil rights, privacy, and governmental powers.",
    imageUrl: "https://randomuser.me/api/portraits/women/62.jpg",
    category: 'public-service'
  },
];

const WellKnownAlumni = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  
  const filteredAlumni = notableAlumni.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          alumni.field.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "all" || alumni.category === filter;
    return matchesSearch && matchesFilter;
  });
  
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-alumni-navy text-white pt-32 pb-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Notable Alumni</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Celebrating the extraordinary achievements and contributions of our graduates who have made significant impacts in their fields.
            </p>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
              <Input
                type="text"
                placeholder="Search by name or field..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-grow"
              />
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Filter by field" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fields</SelectItem>
                  <SelectItem value="science">Science & Technology</SelectItem>
                  <SelectItem value="business">Business & Economy</SelectItem>
                  <SelectItem value="arts">Arts & Entertainment</SelectItem>
                  <SelectItem value="public-service">Public Service</SelectItem>
                  <SelectItem value="sports">Sports & Athletics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Alumni Listing */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAlumni.length > 0 ? (
                filteredAlumni.map(alumni => (
                  <Card key={alumni.id} className="overflow-hidden hover-lift">
                    <CardContent className="p-0">
                      <div className="h-64 relative overflow-hidden">
                        <img 
                          src={alumni.imageUrl} 
                          alt={alumni.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-white text-xl font-semibold">{alumni.name}</h3>
                          <p className="text-white/80">Class of {alumni.graduationYear}</p>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="text-alumni-gold font-medium mb-2">{alumni.field}</div>
                        <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                          {alumni.bio}
                        </p>
                        <h4 className="font-medium text-alumni-navy mb-2">Key Achievements:</h4>
                        <ul className="text-sm text-gray-600 space-y-1 mb-4">
                          {alumni.achievements.map((achievement, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-alumni-gold mr-2">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                        <Button variant="outline" size="sm" className="w-full">
                          View Full Profile
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-500 text-lg">No alumni found matching your search criteria.</p>
                  <Button onClick={() => { setSearchTerm(""); setFilter("all"); }} className="mt-4">
                    Reset Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Nominate Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-alumni-navy mb-4">Nominate a Notable Alumni</h2>
              <p className="text-gray-600 mb-8">
                Do you know an exceptional graduate who has made significant contributions in their field? 
                Help us recognize and celebrate their achievements by submitting a nomination.
              </p>
              <Button className="bg-alumni-blue hover:bg-alumni-navy">Submit a Nomination</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default WellKnownAlumni;
