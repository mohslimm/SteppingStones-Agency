import React from 'react';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import useSEO from '../hooks/useSEO';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-xl font-bold text-white mb-3 border-b border-white/10 pb-3">{title}</h2>
    <div className="text-slate-400 text-sm leading-relaxed space-y-3">{children}</div>
  </div>
);

const PrivacyPolicy = () => {
  useSEO({
    title: 'Privacy Policy',
    description: 'How Stepping Stones Agency collects, uses, and protects your personal information.',
  });

  const updated = 'March 1, 2026';

  return (
    <>
      <main className="flex-1 pt-40 pb-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Shield size={20} className="text-primary" />
              </div>
              <span className="text-secondary font-bold tracking-widest text-xs uppercase">Legal</span>
            </div>
            <h1 className="text-4xl font-black text-white mb-3">Privacy Policy</h1>
            <p className="text-slate-500 text-sm">Last updated: {updated}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <Section title="1. Who We Are">
              <p>Stepping Stones Agency ("we", "our", "us") is a software engineering firm. Our website is <strong className="text-slate-300">steppingstones.agency</strong>. This policy explains how we collect and handle personal data submitted through our website.</p>
            </Section>

            <Section title="2. What Information We Collect">
              <p>We collect information you provide directly when you use our contact form or newsletter subscription, including:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Full name</li>
                <li>Email address</li>
                <li>Project details and budget range you provide voluntarily</li>
                <li>Industry/niche information</li>
              </ul>
              <p>We also collect standard technical data automatically: IP address, browser type, pages visited, and referral source — solely for analytics and security purposes.</p>
            </Section>

            <Section title="3. How We Use Your Information">
              <p>We use your data exclusively to:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Respond to project enquiries you initiated</li>
                <li>Send you engineering insights if you subscribed to our newsletter</li>
                <li>Improve our website and services</li>
                <li>Prevent fraud and ensure security</li>
              </ul>
              <p>We do <strong className="text-slate-300">not</strong> sell, rent, or share your personal data with third parties for marketing purposes.</p>
            </Section>

            <Section title="4. Data Storage & Security">
              <p>Your data is stored in encrypted, access-controlled databases hosted on reputable cloud providers. We apply industry-standard security measures including TLS encryption in transit and AES-256 encryption at rest.</p>
              <p>Only authorised team members with a legitimate business need can access lead data, protected by multi-factor authentication and role-based access control.</p>
            </Section>

            <Section title="5. Data Retention">
              <p>We retain lead enquiry data for up to 24 months from the point of submission, or until you request deletion, whichever comes first. Newsletter subscription data is retained until you unsubscribe.</p>
            </Section>

            <Section title="6. Your Rights">
              <p>Under GDPR and applicable privacy laws, you have the right to:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong className="text-slate-300">Access</strong> — Request a copy of the data we hold about you</li>
                <li><strong className="text-slate-300">Rectification</strong> — Correct inaccurate data</li>
                <li><strong className="text-slate-300">Erasure</strong> — Request deletion of your personal data</li>
                <li><strong className="text-slate-300">Portability</strong> — Receive your data in a portable format</li>
                <li><strong className="text-slate-300">Objection</strong> — Object to processing of your data</li>
              </ul>
              <p>To exercise any right, email: <a href="mailto:contact@steppingstone.agency" className="text-primary hover:underline">contact@steppingstone.agency</a></p>
            </Section>

            <Section title="7. Cookies">
              <p>We use only essential cookies required for the website to function securely. We do not use tracking or advertising cookies. No third-party cookies are loaded without your consent.</p>
            </Section>

            <Section title="8. Third-Party Services">
              <p>We may use the following third-party services, each with their own privacy policies:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Hosting infrastructure providers (e.g., Railway, Vercel)</li>
                <li>Error monitoring (e.g., Sentry)</li>
              </ul>
            </Section>

            <Section title="9. Changes to This Policy">
              <p>We may update this policy periodically. The "Last updated" date reflects the most recent revision. Continued use of our site after changes constitutes acceptance.</p>
            </Section>

            <Section title="10. Contact">
              <p>Questions about this policy? Contact us at <a href="mailto:contact@steppingstone.agency" className="text-primary hover:underline">contact@steppingstone.agency</a></p>
            </Section>
          </motion.div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4">
            <Link to="/" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <Link to="/terms" className="text-sm text-primary hover:underline">View Terms of Service →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
