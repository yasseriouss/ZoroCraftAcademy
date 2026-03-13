/**
 * @file LegalPages.tsx
 * @description Bundled static legal pages for Terms and Privacy.
 * @page /terms, /privacy
 */

import React from 'react';

export const Terms: React.FC = () => {
  return (
    <div className="w-full min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-cream mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none text-neutral-400 space-y-6">
          <p>Last updated: March 12, 2026</p>
          
          <h2 className="text-xl font-bold text-cream">1. Acceptance of Terms</h2>
          <p>By accessing and using Zoro Craft Academy (the "Platform"), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our platform.</p>
          
          <h2 className="text-xl font-bold text-cream">2. Educational Content License</h2>
          <p>All content provided on this platform, including but not limited to manuals, lessons, images, and tools, is strictly for educational purposes. You may not reproduce, distribute, or commercially exploit this content without explicit written permission.</p>
          
          <h2 className="text-xl font-bold text-cream">3. Disclaimer of Warranties</h2>
          <p>The platform is provided "as is". We make no warranties, expressed or implied, regarding the accuracy, reliability, or availability of the content. Users are responsible for their own actions when utilizing software tools learned through the platform.</p>
          
          <h2 className="text-xl font-bold text-cream">4. Modifications</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the platform after such changes constitutes your consent to the updated terms.</p>
        </div>
      </div>
    </div>
  );
};

export const Privacy: React.FC = () => {
  return (
    <div className="w-full min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-cream mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none text-neutral-400 space-y-6">
          <p>Last updated: March 12, 2026</p>
          
          <h2 className="text-xl font-bold text-cream">1. Information Collection</h2>
          <p>Zoro Craft Academy operates mainly as a static, free educational resource. We do not require accounts, and we do not collect personally identifiable information implicitly. If you contact us via our Contact form, we collect the email address and name you provide solely to respond to your inquiry.</p>
          
          <h2 className="text-xl font-bold text-cream">2. Cookies and Tracking</h2>
          <p>We use standard local storage mechanisms (such as cookies) solely for operational necessities (e.g., remembering your theme preference or UI state). We do not deploy third-party advertising trackers.</p>
          
          <h2 className="text-xl font-bold text-cream">3. Data Security</h2>
          <p>We implement appropriate security measures to protect against unauthorized access or alteration of any data we hold. However, no internet transmission is entirely secure, and we cannot guarantee absolute security.</p>
          
          <h2 className="text-xl font-bold text-cream">4. Changes to Policy</h2>
          <p>We may update this Privacy Policy periodically. We encourage users to frequently check this page for any changes regarding how we protect personal information.</p>
        </div>
      </div>
    </div>
  );
};
