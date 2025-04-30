
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

type Entrepreneur = {
  id: number;
  name: string;
  graduationYear: string;
  company: string;
  industry: string;
  description: string;
  imageUrl: string;
  companyLogo: string;
  companyUrl: string;
  offerings: string[];
  category: 'tech' | 'healthcare' | 'finance' | 'education' | 'retail' | 'services';
};

const entrepreneurs: Entrepreneur[] = [
  {
    id: 1,
    name: "Priya Sharma",
    graduationYear: "2010",
    company: "EcoTech Solutions",
    industry: "Clean Energy",
    description: "EcoTech Solutions develops innovative solar power technologies for residential and commercial applications. Our patented flexible solar panels can be integrated into various building materials.",
    imageUrl: "https://randomuser.me/api/portraits/women/45.jpg",
    companyLogo: "https://via.placeholder.com/150x50?text=EcoTech",
    companyUrl: "https://example.com",
    offerings: ["Solar installation", "Energy consulting", "Smart home integration"],
    category: "tech"
  },
  {
    id: 2,
    name: "Michael Chen",
    graduationYear: "2015",
    company: "HealthPlus",
    industry: "Healthcare Technology",
    description: "HealthPlus creates AI-powered diagnostic tools that help healthcare providers deliver faster and more accurate diagnoses for patients. Our software is used in over 200 clinics nationwide.",
    imageUrl: "https://randomuser.me/api/portraits/men/22.jpg",
    companyLogo: "https://via.placeholder.com/150x50?text=HealthPlus",
    companyUrl: "https://example.com",
    offerings: ["Diagnostic software", "Telemedicine platform", "Healthcare analytics"],
    category: "healthcare"
  },
  {
    id: 3,
    name: "Sarah Rodriguez",
    graduationYear: "2012",
    company: "LearnHub",
    industry: "EdTech",
    description: "LearnHub is transforming education through personalized learning experiences. Our adaptive learning platform adjusts to each student's needs and learning style.",
    imageUrl: "https://randomuser.me/api/portraits/women/28.jpg",
    companyLogo: "https://via.placeholder.com/150x50?text=LearnHub",
    companyUrl: "https://example.com",
    offerings: ["K-12 learning platform", "Corporate training solutions", "Educational content development"],
    category: "education"
  },
  {
    id: 4,
    name: "David Washington",
    graduationYear: "2008",
    company: "FinanceIQ",
    industry: "Financial Services",
    description: "FinanceIQ provides wealth management and financial planning services, leveraging technology to bring professional financial advice to underserved communities.",
    imageUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    companyLogo: "https://via.placeholder.com/150x50?text=FinanceIQ",
    companyUrl: "https://example.com",
    offerings: ["Wealth management", "Retirement planning", "Financial literacy workshops"],
    category: "finance"
  },
  {
    id: 5,
    name: "Lisa Kim",
    graduationYear: "2016",
    company: "StyleBox",
    industry: "Fashion E-commerce",
    description: "StyleBox is a curated fashion subscription service that delivers personalized style selections to your door monthly, based on AI analysis of your preferences and body type.",
    imageUrl: "https://randomuser.me/api/portraits/women/62.jpg",
    companyLogo: "https://via.placeholder.com/150x50?text=StyleBox",
    companyUrl: "https://example.com",
    offerings: ["Fashion subscription", "Personal styling", "Ethical fashion marketplace"],
    category: "retail"
  },
  {
    id: 6,
    name: "James Wilson",
    graduationYear: "2009",
    company: "ConsultPro",
    industry: "Business Consulting",
    description: "ConsultPro specializes in helping small businesses optimize their operations, improve efficiency, and scale sustainably through data-driven strategies and executive coaching.",
    imageUrl: "https://randomuser.me/api/portraits/men/67.jpg",
    companyLogo: "https://via.placeholder.com/150x50?text=ConsultPro",
    companyUrl: "https://example.com",
    offerings: ["Business strategy", "Process optimization", "Executive coaching"],
    category: "services"
  },
];

const Entrepreneurs = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-alumni-navy text-white pt-32 pb-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Alumni Entrepreneurs</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Celebrating the innovation and business acumen of our alumni who have launched successful ventures across various industries.
            </p>
          </div>
        </section>

        {/* Entrepreneurs Showcase */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="all" className="space-y-8">
              <div className="flex justify-center">
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="tech">Technology</TabsTrigger>
                  <TabsTrigger value="healthcare">Healthcare</TabsTrigger>
                  <TabsTrigger value="finance">Finance</TabsTrigger>
                  <TabsTrigger value="education">Education</TabsTrigger>
                  <TabsTrigger value="retail">Retail</TabsTrigger>
                  <TabsTrigger value="services">Services</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="all">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {entrepreneurs.map(entrepreneur => (
                    <EntrepreneurCard key={entrepreneur.id} entrepreneur={entrepreneur} />
                  ))}
                </div>
              </TabsContent>
              
              {/* Content for other tabs */}
              {['tech', 'healthcare', 'finance', 'education', 'retail', 'services'].map(category => (
                <TabsContent key={category} value={category}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {entrepreneurs
                      .filter(e => e.category === category)
                      .map(entrepreneur => (
                        <EntrepreneurCard key={entrepreneur.id} entrepreneur={entrepreneur} />
                      ))
                    }
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Featured Success Story */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-alumni-navy text-center mb-12">Featured Success Story</h2>
            
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
              <div className="md:flex">
                <div className="md:flex-shrink-0">
                  <img 
                    className="h-48 w-full object-cover md:w-48" 
                    src="https://randomuser.me/api/portraits/women/75.jpg" 
                    alt="Featured Entrepreneur" 
                  />
                </div>
                <div className="p-8">
                  <div className="uppercase tracking-wide text-sm text-alumni-gold font-semibold">Class of 2005</div>
                  <h3 className="mt-1 text-2xl font-semibold text-alumni-navy">
                    Jennifer Martinez: From Campus Project to Industry Leader
                  </h3>
                  <p className="mt-2 text-gray-600">
                    What started as a senior capstone project in the Engineering department has grown into ClimateTech, 
                    a company valued at over $50 million that's revolutionizing how buildings manage energy consumption. 
                    Jennifer credits her university experience for laying the foundation for her entrepreneurial journey.
                  </p>
                  <div className="mt-4">
                    <Link to="#" className="text-alumni-blue hover:text-alumni-navy flex items-center text-sm font-medium">
                      Read her full story <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Entrepreneur Support Program */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-alumni-navy mb-4">Entrepreneur Support Program</h2>
                <p className="text-gray-600">
                  Our Alumni Association is committed to supporting the next generation of entrepreneurs. 
                  Through mentorship, networking opportunities, and resources, we help alumni transform their innovative ideas into successful businesses.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-alumni-navy mb-4">For New Entrepreneurs</h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Mentorship from experienced alumni business owners</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Startup workshops and webinars</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Access to seed funding opportunities</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Co-working space access on campus</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Legal and financial advisory services</span>
                      </li>
                    </ul>
                    <Link 
                      to="#" 
                      className="block text-center mt-6 bg-alumni-blue text-white px-4 py-2 rounded-md hover:bg-alumni-navy transition-colors"
                    >
                      Apply for Support
                    </Link>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-alumni-navy mb-4">For Established Businesses</h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Feature your business on our directory</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Connect with alumni talent pool</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Participate in alumni business showcase events</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Access to growth capital network</span>
                      </li>
                      <li className="flex items-start">
                        <div className="mr-3 text-alumni-gold">•</div>
                        <span>Executive education opportunities</span>
                      </li>
                    </ul>
                    <Link 
                      to="#" 
                      className="block text-center mt-6 bg-alumni-gold text-alumni-navy px-4 py-2 rounded-md hover:bg-alumni-gold/90 transition-colors"
                    >
                      Partner With Us
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

// Entrepreneur Card Component
const EntrepreneurCard = ({ entrepreneur }: { entrepreneur: Entrepreneur }) => {
  return (
    <Card className="overflow-hidden hover-lift">
      <CardContent className="p-0">
        <div className="relative">
          <img 
            src={entrepreneur.imageUrl} 
            alt={entrepreneur.name}
            className="w-full h-48 object-cover"
          />
          <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
            <h3 className="text-white font-semibold">{entrepreneur.name}</h3>
            <p className="text-white/80 text-sm">Class of {entrepreneur.graduationYear}</p>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="font-medium text-alumni-navy">{entrepreneur.company}</h4>
              <p className="text-sm text-gray-500">{entrepreneur.industry}</p>
            </div>
            <img 
              src={entrepreneur.companyLogo} 
              alt={`${entrepreneur.company} logo`}
              className="h-8"
            />
          </div>
          <p className="text-gray-600 text-sm mb-4">
            {entrepreneur.description}
          </p>
          <div className="mb-4">
            <h5 className="text-sm font-semibold text-alumni-navy mb-2">Services/Products:</h5>
            <div className="flex flex-wrap gap-2">
              {entrepreneur.offerings.map((offering, index) => (
                <span 
                  key={index}
                  className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700"
                >
                  {offering}
                </span>
              ))}
            </div>
          </div>
          <a 
            href={entrepreneur.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-alumni-blue hover:text-alumni-navy flex items-center text-sm font-medium"
          >
            Visit Website <ExternalLink size={14} className="ml-1" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default Entrepreneurs;
