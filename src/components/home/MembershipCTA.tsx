
import React from 'react';
import { Button } from '@/components/ui/button';

const MembershipCTA = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-alumni-navy mb-4">
            Join Our Alumni Association
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Connect with fellow alumni, access exclusive resources, and stay involved with your alma mater. 
            Your membership helps support scholarships and campus initiatives.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-50 rounded-lg p-6 hover-lift">
              <h3 className="text-xl font-semibold text-alumni-navy mb-2">Annual Membership</h3>
              <div className="text-3xl font-bold text-alumni-gold mb-2">$50</div>
              <p className="text-gray-600 mb-4">Renews yearly</p>
              <ul className="text-left text-gray-600 space-y-2 mb-6">
                <li>• Access to alumni events</li>
                <li>• Digital newsletter</li>
                <li>• Networking opportunities</li>
                <li>• Campus library access</li>
              </ul>
              <Button className="w-full bg-alumni-blue hover:bg-alumni-navy">Join Now</Button>
            </div>
            
            <div className="bg-alumni-navy text-white rounded-lg p-6 shadow-lg transform scale-105 hover-lift">
              <div className="bg-alumni-gold text-alumni-navy text-xs font-bold uppercase px-2 py-1 rounded absolute -mt-9 mx-auto left-0 right-0 w-fit">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold mb-2">Lifetime Membership</h3>
              <div className="text-3xl font-bold text-alumni-gold mb-2">$500</div>
              <p className="text-white/80 mb-4">One-time payment</p>
              <ul className="text-left text-white/80 space-y-2 mb-6">
                <li>• All annual benefits</li>
                <li>• Priority event registration</li>
                <li>• Exclusive alumni gear</li>
                <li>• Special campus privileges</li>
                <li>• Recognition in alumni hall</li>
              </ul>
              <Button className="w-full bg-alumni-gold text-alumni-navy hover:bg-alumni-gold/90">Join Now</Button>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 hover-lift">
              <h3 className="text-xl font-semibold text-alumni-navy mb-2">Recent Graduate</h3>
              <div className="text-3xl font-bold text-alumni-gold mb-2">$25</div>
              <p className="text-gray-600 mb-4">For grads within 3 years</p>
              <ul className="text-left text-gray-600 space-y-2 mb-6">
                <li>• Access to alumni events</li>
                <li>• Digital newsletter</li>
                <li>• Career development resources</li>
                <li>• Mentorship opportunities</li>
              </ul>
              <Button className="w-full bg-alumni-blue hover:bg-alumni-navy">Join Now</Button>
            </div>
          </div>
          
          <p className="text-sm text-gray-500">
            Questions about membership? <a href="/contact" className="text-alumni-blue hover:underline">Contact us</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default MembershipCTA;
