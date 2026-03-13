/**
 * @file Contact.tsx
 * @description Contact page with a static form layout.
 * @page /contact
 */

import React from 'react';
import { Mail, MessageSquare, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Contact: React.FC = () => {
  return (
    <div className="w-full min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-cream mb-6 flex items-center justify-center gap-4">
            <MessageSquare className="text-amber-500" size={40} /> Get in Touch
          </h1>
          <p className="text-xl text-neutral-400 mb-8 max-w-2xl mx-auto">
            Have questions about a module, found a bug, or want to contribute? Reach out to our team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* --- Contact Form --- */}
          <div className="bg-[#1A222C] border border-white/5 p-8 rounded-2xl shadow-xl">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2">Name</label>
                <input type="text" className="w-full bg-charcoal border border-white/10 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-amber-500 transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-charcoal border border-white/10 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-amber-500 transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2">Message</label>
                <textarea rows={5} className="w-full bg-charcoal border border-white/10 rounded-lg px-4 py-3 text-cream focus:outline-none focus:border-amber-500 transition-colors" placeholder="How can we help?"></textarea>
              </div>
              <Button className="w-full" type="button">Send Message</Button>
            </form>
          </div>

          {/* --- Support Information --- */}
          <div className="space-y-8 flex flex-col justify-center">
            <div className="flex bg-[#1A222C] border border-white/5 p-6 rounded-2xl items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-cream mb-1">Email Support</h3>
                <p className="text-neutral-400 text-sm mb-2">Our team aims to respond within 24 hours.</p>
                <a href="mailto:support@zorocraft.com" className="text-amber-500 font-medium hover:underline">support@zorocraft.com</a>
              </div>
            </div>

            <div className="flex bg-[#1A222C] border border-white/5 p-6 rounded-2xl items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-cream mb-1">Headquarters</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Zoro Craft Academy Studio<br />
                  123 Innovation Drive, Suite 400<br />
                  Tech District, CA 90210
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
