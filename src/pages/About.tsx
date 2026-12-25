
import React from 'react';
import { useLocation } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { scrollToElement } from '@/lib/scroll';

const TAB_VALUES = ['overview', 'objectives', 'office-bearers', 'history', 'bylaws', 'reports'];

const About = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = React.useState('overview');
  const tabsSectionRef = React.useRef<HTMLElement>(null);

  // Open the tab named in the URL hash (e.g. /about#history) and scroll to it.
  React.useEffect(() => {
    const hash = decodeURIComponent(location.hash.replace('#', ''));
    if (!TAB_VALUES.includes(hash)) return;

    setActiveTab(hash);
    requestAnimationFrame(() => {
      if (tabsSectionRef.current) scrollToElement(tabsSectionRef.current);
    });
  }, [location.hash]);

  return (
    <main>
        {/* Hero Section */}
        <section className="bg-alumni-navy text-white pt-32 pb-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Learn about our mission, history, and the people behind the Alumni Association.
            </p>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-16" ref={tabsSectionRef}>
          <div className="container mx-auto px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
              <div className="flex justify-center">
                <TabsList className="grid w-full max-w-4xl grid-cols-3 md:grid-cols-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="objectives">Objectives</TabsTrigger>
                  <TabsTrigger value="office-bearers">Office Bearers</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                  <TabsTrigger value="bylaws">Bylaws</TabsTrigger>
                  <TabsTrigger value="reports">AGM Reports</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="overview" className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-alumni-navy mb-6">Overview</h2>
                <p className="text-gray-600 mb-4">
                  The Alumni Association was established in 1975 with the aim of fostering a lifelong connection between the university and its graduates. 
                  We serve as a bridge connecting past, present, and future students of our institution.
                </p>
                <p className="text-gray-600 mb-4">
                  Our association works to strengthen the bonds between alumni, support current students, and contribute to the continued growth and 
                  development of our alma mater. Through various programs and initiatives, we strive to create a vibrant and engaged alumni community.
                </p>
                <div className="bg-gray-50 p-6 rounded-lg mt-8">
                  <h3 className="text-xl font-semibold text-alumni-navy mb-4">Our Mission</h3>
                  <p className="text-gray-600">
                    To foster a lifelong and worldwide community of alumni united by their shared experiences, to provide valued services to members, 
                    and to support the mission of the University through advocacy and financial support.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="objectives" className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-alumni-navy mb-6">Our Objectives</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-alumni-gold flex items-center justify-center text-alumni-navy font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Foster Alumni Connections</h3>
                      <p className="text-gray-600 mt-2">
                        Maintain and strengthen the relationship between alumni and their alma mater through regular communications, events, and networking opportunities.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-alumni-gold flex items-center justify-center text-alumni-navy font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Support Current Students</h3>
                      <p className="text-gray-600 mt-2">
                        Provide scholarships, mentoring, internships, and career guidance to help current students succeed in their academic and professional pursuits.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-alumni-gold flex items-center justify-center text-alumni-navy font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Enhance University Growth</h3>
                      <p className="text-gray-600 mt-2">
                        Contribute to the university's development through fundraising activities, donations, and establishing facilities that benefit the campus community.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-alumni-gold flex items-center justify-center text-alumni-navy font-bold">
                      4
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Promote Institutional Excellence</h3>
                      <p className="text-gray-600 mt-2">
                        Advocate for the university's mission and values in various professional, social, and community settings to enhance its reputation.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-alumni-gold flex items-center justify-center text-alumni-navy font-bold">
                      5
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Facilitate Continuous Learning</h3>
                      <p className="text-gray-600 mt-2">
                        Offer continuing education opportunities, professional development programs, and access to university resources for lifelong learning.
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="office-bearers" className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-alumni-navy mb-6">Office Bearers</h2>
                <p className="text-gray-600 mb-8">
                  Meet the dedicated team of alumni who serve as officers and committee members, working tirelessly to advance the mission of our association.
                </p>
                
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                      <img src="https://randomuser.me/api/portraits/men/42.jpg" alt="President" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Dr. Robert Chen</h3>
                      <p className="text-alumni-gold font-medium">President</p>
                      <p className="text-gray-600 mt-1">Class of 1992</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Professor of Economics and Business Strategy
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                      <img src="https://randomuser.me/api/portraits/women/28.jpg" alt="Vice President" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Anita Sharma</h3>
                      <p className="text-alumni-gold font-medium">Vice President</p>
                      <p className="text-gray-600 mt-1">Class of 1998</p>
                      <p className="text-sm text-gray-500 mt-2">
                        CEO of Global Technology Solutions
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                      <img src="https://randomuser.me/api/portraits/men/22.jpg" alt="Secretary" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">James Wilson</h3>
                      <p className="text-alumni-gold font-medium">Secretary</p>
                      <p className="text-gray-600 mt-1">Class of 2005</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Corporate Communications Director
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                      <img src="https://randomuser.me/api/portraits/women/52.jpg" alt="Treasurer" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-alumni-navy">Maria Rodriguez</h3>
                      <p className="text-alumni-gold font-medium">Treasurer</p>
                      <p className="text-gray-600 mt-1">Class of 2000</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Financial Controller at First National Bank
                      </p>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-semibold text-alumni-navy mt-12 mb-6">Board Members</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                          <img src={`https://randomuser.me/api/portraits/${i % 2 ? 'men' : 'women'}/${i * 10 + 5}.jpg`} 
                               alt={`Board Member ${i}`} 
                               className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-alumni-navy">Board Member {i}</h4>
                          <p className="text-xs text-gray-500">Class of {2000 + i}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="history" className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-alumni-navy mb-6">Our History</h2>
                <p className="text-gray-600 mb-8">
                  The Alumni Association has a rich history spanning over four decades, growing from a small group of dedicated graduates to a global network of alumni.
                </p>
                
                <div className="space-y-12">
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="text-xl font-bold text-alumni-gold mr-4">1975</div>
                      <div className="h-0.5 flex-grow bg-alumni-gold/30"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-2">Founding of the Association</h3>
                    <p className="text-gray-600">
                      The Alumni Association was officially established with 50 founding members who were committed to maintaining their connection to the university and supporting future generations of students.
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="text-xl font-bold text-alumni-gold mr-4">1982</div>
                      <div className="h-0.5 flex-grow bg-alumni-gold/30"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-2">First Scholarship Fund</h3>
                    <p className="text-gray-600">
                      The association launched its first scholarship program, raising $50,000 to support deserving students with financial needs. This marked the beginning of our ongoing commitment to educational support.
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="text-xl font-bold text-alumni-gold mr-4">1995</div>
                      <div className="h-0.5 flex-grow bg-alumni-gold/30"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-2">Alumni Center Opening</h3>
                    <p className="text-gray-600">
                      After years of fundraising efforts, the association opened the Alumni Center on campus, providing a permanent home for alumni activities, meetings, and events.
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="text-xl font-bold text-alumni-gold mr-4">2005</div>
                      <div className="h-0.5 flex-grow bg-alumni-gold/30"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-2">Global Network Expansion</h3>
                    <p className="text-gray-600">
                      The association expanded its reach internationally, establishing chapters in major cities around the world and connecting alumni across continents.
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="text-xl font-bold text-alumni-gold mr-4">2015</div>
                      <div className="h-0.5 flex-grow bg-alumni-gold/30"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-2">40th Anniversary Celebration</h3>
                    <p className="text-gray-600">
                      A milestone celebration marked four decades of alumni engagement and contributions to the university, with over 1,000 alumni attending the gala event.
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="text-xl font-bold text-alumni-gold mr-4">2020</div>
                      <div className="h-0.5 flex-grow bg-alumni-gold/30"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-2">Digital Transformation</h3>
                    <p className="text-gray-600">
                      The association embraced technology to connect alumni virtually, launching a comprehensive digital platform for networking, mentorship, and continued engagement during global challenges.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="bylaws" className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-alumni-navy mb-6">Association Bylaws</h2>
                <p className="text-gray-600 mb-8">
                  The following bylaws govern the operations, management, and procedures of the Alumni Association.
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                  <h3 className="text-xl font-semibold text-alumni-navy mb-4">Download Documents</h3>
                  <div className="space-y-4">
                    <a href="#" className="flex items-center text-alumni-blue hover:text-alumni-navy">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                      </svg>
                      Complete Bylaws Document (PDF)
                    </a>
                    <a href="#" className="flex items-center text-alumni-blue hover:text-alumni-navy">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                      </svg>
                      Membership Rules & Guidelines (PDF)
                    </a>
                    <a href="#" className="flex items-center text-alumni-blue hover:text-alumni-navy">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                      </svg>
                      Elections Procedures (PDF)
                    </a>
                  </div>
                </div>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-3">Article I: Name and Purpose</h3>
                    <p className="text-gray-600">
                      The name of this organization shall be "The Alumni Association," hereafter referred to as the "Association." 
                      The purpose of the Association is to foster a spirit of loyalty, promote the welfare of the University, and establish a mutually beneficial relationship between the University and its alumni.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-3">Article II: Membership</h3>
                    <p className="text-gray-600 mb-3">
                      Membership in the Association shall be available to all graduates and former students of the University, as well as current and former faculty and staff.
                    </p>
                    <ul className="list-disc pl-5 text-gray-600 space-y-1">
                      <li>Regular Members: All graduates of the University</li>
                      <li>Associate Members: Former students who did not graduate</li>
                      <li>Honorary Members: Individuals who have made significant contributions to the University</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-alumni-navy mb-3">Article III: Governance</h3>
                    <p className="text-gray-600">
                      The Association shall be governed by a Board of Directors consisting of elected officers and appointed representatives. 
                      The Board shall establish policies, approve budgets, and oversee the activities of the Association in accordance with its mission and bylaws.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reports" className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-alumni-navy mb-6">Annual General Meeting Reports</h2>
                <p className="text-gray-600 mb-8">
                  Access reports from our Annual General Meetings, which provide detailed information about the Association's activities, finances, and future plans.
                </p>
                
                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                  <h3 className="text-xl font-semibold text-alumni-navy mb-4">Latest AGM</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-alumni-blue">2024 Annual General Meeting</p>
                      <p className="text-sm text-gray-500">Held on March 15, 2024</p>
                    </div>
                    <a href="#" className="bg-alumni-gold text-alumni-navy px-4 py-2 rounded-md text-sm font-medium hover:bg-alumni-gold/90 transition-colors">
                      Download Report
                    </a>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-alumni-navy mb-2">Previous Reports</h3>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meeting Date</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Report</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {[2023, 2022, 2021, 2020, 2019].map(year => (
                          <tr key={year} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{year}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">March {10 + (year % 5)}, {year}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {year % 2 === 0 ? 'Alumni Center' : 'University Hall'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {100 + (year % 10) * 20} members
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <a href="#" className="text-alumni-blue hover:text-alumni-navy">Download</a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="text-center mt-6">
                    <a href="#" className="text-alumni-blue hover:text-alumni-navy text-sm">
                      View Archive of All Reports (1975-2018)
                    </a>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
    </main>
  );
};

export default About;
