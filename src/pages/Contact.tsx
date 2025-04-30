
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Card, 
  CardContent 
} from '@/components/ui/card';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone,
  User
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Contact = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-alumni-navy text-white pt-32 pb-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Have questions or want to get involved? Reach out to the Alumni Association - we'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-bold text-alumni-navy mb-6">Send Us a Message</h2>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                      <Input id="lastName" placeholder="Doe" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                    <Input id="email" type="email" placeholder="johndoe@example.com" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="graduationYear" className="text-sm font-medium text-gray-700">Graduation Year</label>
                    <Input id="graduationYear" placeholder="e.g., 2010" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="inquiryType" className="text-sm font-medium text-gray-700">Inquiry Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Question</SelectItem>
                        <SelectItem value="membership">Membership</SelectItem>
                        <SelectItem value="events">Events</SelectItem>
                        <SelectItem value="donations">Donations/Giving</SelectItem>
                        <SelectItem value="volunteering">Volunteering</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                    <Textarea id="message" placeholder="Your message here..." className="min-h-[150px]" />
                  </div>

                  <Button type="submit" className="w-full bg-alumni-blue hover:bg-alumni-navy">
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-alumni-navy mb-6">Get in Touch</h2>
                
                <div className="space-y-8">
                  {/* Physical Address */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg text-alumni-navy mb-4">Alumni Office</h3>
                      <address className="not-italic text-gray-600">
                        <p className="mb-2">Alumni Relations Office</p>
                        <p className="mb-2">123 University Avenue</p>
                        <p className="mb-2">College Town, ST 12345</p>
                      </address>
                      <div className="mt-4">
                        <p className="text-sm text-gray-500">
                          <span className="font-medium">Office Hours:</span> Monday-Friday, 9am-5pm
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Contact Methods */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg text-alumni-navy mb-4">Contact Information</h3>
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <Phone className="h-5 w-5 text-alumni-gold mr-3 mt-0.5" />
                          <div>
                            <p className="font-medium">Phone</p>
                            <p className="text-gray-600">(123) 456-7890</p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <Mail className="h-5 w-5 text-alumni-gold mr-3 mt-0.5" />
                          <div>
                            <p className="font-medium">Email</p>
                            <a href="mailto:alumni@university.edu" className="text-alumni-blue hover:underline">alumni@university.edu</a>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <User className="h-5 w-5 text-alumni-gold mr-3 mt-0.5" />
                          <div>
                            <p className="font-medium">Alumni Director</p>
                            <p className="text-gray-600">Dr. Jennifer Smith</p>
                            <a href="mailto:j.smith@university.edu" className="text-alumni-blue hover:underline text-sm">j.smith@university.edu</a>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Social Media */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg text-alumni-navy mb-4">Connect With Us</h3>
                      <div className="flex space-x-4">
                        <a 
                          href="https://facebook.com" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="bg-alumni-navy hover:bg-alumni-blue text-white p-3 rounded-full transition-colors"
                          aria-label="Facebook"
                        >
                          <Facebook size={20} />
                        </a>
                        <a 
                          href="https://instagram.com" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="bg-alumni-navy hover:bg-alumni-blue text-white p-3 rounded-full transition-colors"
                          aria-label="Instagram"
                        >
                          <Instagram size={20} />
                        </a>
                        <a 
                          href="https://linkedin.com" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="bg-alumni-navy hover:bg-alumni-blue text-white p-3 rounded-full transition-colors"
                          aria-label="LinkedIn"
                        >
                          <Linkedin size={20} />
                        </a>
                      </div>
                      <p className="mt-4 text-gray-600 text-sm">
                        Follow us on social media to stay updated on alumni news, events, and opportunities.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-alumni-navy mb-6">Campus Map</h2>
            <div className="bg-gray-200 rounded-lg overflow-hidden h-[400px] relative">
              {/* Replace this with an actual map integration */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                <p className="text-gray-600">Interactive campus map would be displayed here</p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <a href="#" className="text-alumni-blue hover:text-alumni-navy inline-flex items-center">
                View Full Campus Map and Directions
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-alumni-navy mb-6 text-center">Frequently Asked Questions</h2>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-lg text-alumni-navy mb-2">How do I update my contact information?</h3>
                  <p className="text-gray-600">
                    You can update your contact details through our alumni portal or by emailing us directly at alumni@university.edu with your new information.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-lg text-alumni-navy mb-2">How can I get involved with the Alumni Association?</h3>
                  <p className="text-gray-600">
                    There are many ways to get involved! You can volunteer for events, mentor current students, join a regional alumni chapter, or serve on a committee. Contact us for specific opportunities.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-lg text-alumni-navy mb-2">How do I access my alumni benefits?</h3>
                  <p className="text-gray-600">
                    Most benefits are accessible through your alumni portal account. If you haven't activated your account, please email us and we'll help you get set up.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-lg text-alumni-navy mb-2">Can I donate to a specific program or scholarship?</h3>
                  <p className="text-gray-600">
                    Yes! You can direct your donation to a specific department, program, or scholarship fund. Contact our development office for more information on targeted giving.
                  </p>
                </div>
              </div>
              
              <div className="text-center mt-8">
                <p className="text-gray-600 mb-4">Don't see the answer to your question?</p>
                <Button variant="outline">
                  View All FAQs
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
