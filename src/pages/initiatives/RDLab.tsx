
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Building, Milestone, Trophy, CircleDollarSign, Users, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const labImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    alt: "R&D Lab facilities"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80", 
    alt: "Research team working in the lab"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
    alt: "Lab equipment"
  },
];

const RDLab = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-alumni-navy to-alumni-blue py-20 relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Alumni R&D Innovation Lab
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Bridging academic research with industry innovation through alumni expertise and support.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-alumni-gold text-black hover:bg-alumni-gold/90">
                  Support the Lab
                </Button>
                <Button variant="outline" className="text-white border-white/30 hover:bg-white/10">
                  <Link to="#lab-tour" className="flex items-center">
                    Virtual Tour <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-full md:w-1/2 h-full opacity-20 md:opacity-10">
            <img 
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=800&q=80" 
              alt="Lab background" 
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold text-alumni-navy mb-6">About the Innovation Lab</h2>
                <p className="text-gray-700 mb-4">
                  The Alumni R&D Innovation Lab was established in 2020 through generous donations from our alumni community with the vision of creating a space where academic research can directly impact industry challenges.
                </p>
                <p className="text-gray-700 mb-4">
                  Located in the Engineering Block, this state-of-the-art facility spans 10,000 square feet and houses advanced equipment for research across mechanical engineering, computer science, biotechnology, and material sciences.
                </p>
                <p className="text-gray-700 mb-6">
                  The lab serves as a collaborative platform where current students, faculty, and alumni experts work together on innovative projects that address real-world problems and create entrepreneurial opportunities.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="flex items-center">
                    <Building className="text-alumni-blue mr-2" />
                    <span className="text-gray-700">10,000 sq ft facility</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="text-alumni-blue mr-2" />
                    <span className="text-gray-700">50+ researchers</span>
                  </div>
                  <div className="flex items-center">
                    <Milestone className="text-alumni-blue mr-2" />
                    <span className="text-gray-700">25+ projects</span>
                  </div>
                  <div className="flex items-center">
                    <CircleDollarSign className="text-alumni-blue mr-2" />
                    <span className="text-gray-700">$2.5M alumni funding</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="rounded-lg overflow-hidden shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=600&q=80" 
                    alt="R&D Lab" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Activities and Achievements Tabs */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-alumni-navy mb-12">Activities & Achievements</h2>
            
            <Tabs defaultValue="activities" className="max-w-4xl mx-auto">
              <TabsList className="grid grid-cols-3 mb-8">
                <TabsTrigger value="activities">Current Projects</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="publications">Publications</TabsTrigger>
              </TabsList>
              
              <TabsContent value="activities" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-alumni-navy">Smart Agriculture Solutions</h3>
                    <p className="text-gray-600 mb-4">
                      Developing IoT-based solutions for precision agriculture to optimize resource usage and increase crop yield for small-scale farmers.
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Led by: Dr. James Cohen (Class of 1998)</span>
                      <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">In Progress</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-alumni-navy">Medical Imaging AI</h3>
                    <p className="text-gray-600 mb-4">
                      Creating machine learning models to enhance medical imaging diagnostics, focusing on early detection of conditions in underserved communities.
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Led by: Dr. Priya Sharma (Class of 2005)</span>
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Collaboration</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-alumni-navy">Renewable Energy Storage</h3>
                    <p className="text-gray-600 mb-4">
                      Researching advanced materials for more efficient and affordable energy storage solutions to accelerate the adoption of renewable energy sources.
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Led by: Prof. Michael Torres with alumni mentors</span>
                      <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded">Funded Research</span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="achievements" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        <Trophy className="h-6 w-6 text-alumni-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1 text-alumni-navy">National Innovation Award 2024</h3>
                        <p className="text-gray-600">
                          The lab's water purification technology project received the prestigious National Innovation Award for its potential impact on rural communities.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        <Trophy className="h-6 w-6 text-alumni-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1 text-alumni-navy">5 Patents Filed (2023-2024)</h3>
                        <p className="text-gray-600">
                          Research teams at the lab have filed five patents for innovations in sustainable materials, medical devices, and renewable energy technologies.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">
                        <Trophy className="h-6 w-6 text-alumni-gold" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1 text-alumni-navy">Biotech Startup Spinoff</h3>
                        <p className="text-gray-600">
                          The lab's research on biodegradable packaging led to the formation of GreenWrap, Inc., a successful startup now serving clients nationwide.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="publications" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-1 text-alumni-navy">Advanced Materials for Energy Storage Applications</h3>
                    <p className="text-sm text-gray-500 mb-3">Journal of Sustainable Energy Technologies, 2024</p>
                    <p className="text-gray-600">
                      Authors: Dr. R. Patel, S. Washington, T. Miller (Alumni Researcher)
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-1 text-alumni-navy">Machine Learning Approaches to Agricultural Yield Prediction</h3>
                    <p className="text-sm text-gray-500 mb-3">International Conference on Smart Agriculture, 2023</p>
                    <p className="text-gray-600">
                      Authors: J. Cohen (Alumni Lead), P. Singh, L. Zhang
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-1 text-alumni-navy">Novel Approaches to Medical Imaging Using Convolutional Neural Networks</h3>
                    <p className="text-sm text-gray-500 mb-3">Medical AI Journal, 2023</p>
                    <p className="text-gray-600">
                      Authors: Dr. P. Sharma (Alumni), Dr. A. Johnson, K. Patel
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-alumni-navy mb-12">Lab Gallery</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {labImages.map((image) => (
                <div key={image.id} className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <img 
                    src={image.url} 
                    alt={image.alt} 
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <Button className="bg-alumni-navy hover:bg-alumni-navy/90">
                View Complete Gallery
              </Button>
            </div>
          </div>
        </section>

        {/* Funding Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-alumni-navy mb-6">Lab Funding</h2>
              <p className="text-gray-700 mb-10">
                The R&D Lab is primarily funded through generous donations from our alumni community, with 85% of our $2.5 million budget coming from alumni contributions. The remaining funding is provided by industry partnerships and research grants.
              </p>
              
              <div className="bg-white rounded-lg shadow-md p-6 mb-10">
                <h3 className="text-xl font-semibold mb-4 text-alumni-navy">Funding Breakdown</h3>
                <div className="flex flex-col md:flex-row justify-center gap-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-alumni-gold text-alumni-navy text-2xl font-bold">
                      85%
                    </div>
                    <p className="mt-2 text-gray-700">Alumni Donations</p>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-alumni-blue text-white text-2xl font-bold">
                      10%
                    </div>
                    <p className="mt-2 text-gray-700">Industry Partners</p>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-gray-300 text-gray-800 text-2xl font-bold">
                      5%
                    </div>
                    <p className="mt-2 text-gray-700">Research Grants</p>
                  </div>
                </div>
              </div>
              
              <Button className="bg-alumni-gold text-black hover:bg-alumni-gold/90">
                Support the R&D Lab
              </Button>
            </div>
          </div>
        </section>

        {/* External Link Section */}
        <section className="py-16 bg-alumni-navy text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Visit the Lab's Research Portal</h2>
              <p className="text-white/80 mb-8">
                Explore ongoing research projects, read detailed papers, and connect with our research teams through the dedicated R&D Lab Research Portal.
              </p>
              <Button className="bg-white text-alumni-navy hover:bg-white/90 flex items-center mx-auto">
                Visit Research Portal <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default RDLab;
