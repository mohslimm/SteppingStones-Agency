import React from 'react';
import Footer from '../components/layout/Footer';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, ArrowLeft } from 'lucide-react';
import useSEO from '../hooks/useSEO';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-xl font-bold text-white mb-3 border-b border-white/10 pb-3">{title}</h2>
    <div className="text-slate-400 text-sm leading-relaxed space-y-3">{children}</div>
  </div>
);

const Terms = () => {
  useSEO({
    title: 'Terms of Service',
    description: 'Terms and conditions governing the use of Stepping Stones Agency services and website.',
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
              <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                <FileText size={20} className="text-secondary" />
              </div>
              <span className="text-secondary font-bold tracking-widest text-xs uppercase">Legal</span>
            </div>
            <h1 className="text-4xl font-black text-white mb-3">Terms of Service</h1>
            <p className="text-slate-500 text-sm">Last updated: {updated}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <Section title="1. Acceptance of Terms">
              <p>By accessing or using the Stepping Stones Agency website, requesting a quote, or engaging our services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
            </Section>

            <Section title="2. Services">
              <p>Stepping Stones Agency provides bespoke software engineering services including, but not limited to: web application development (MERN stack), React Native mobile applications, automation and bot engineering, performance audits, and ongoing technical retainers.</p>
              <p>The exact scope, timeline, and deliverables for each engagement are defined in a separate Statement of Work (SoW) signed by both parties prior to commencement.</p>
            </Section>

            <Section title="3. Project Engagements">
              <p><strong className="text-slate-300">3.1 Quotes & Proposals.</strong> All quotes provided via our website or email are estimates only and do not constitute a binding contract. A formal proposal and SoW are required before work begins.</p>
              <p><strong className="text-slate-300">3.2 Payment.</strong> Payment terms are specified in the SoW. Typically: 50% deposit before work commences, 50% upon delivery. All payments are non-refundable unless otherwise stated in the SoW.</p>
              <p><strong className="text-slate-300">3.3 Revisions.</strong> The number of revision cycles is specified per engagement tier. Requests outside the agreed scope are subject to additional charges at our standard hourly rate.</p>
            </Section>

            <Section title="4. Intellectual Property">
              <p><strong className="text-slate-300">4.1 Your IP.</strong> All assets, content, and data you provide remain your exclusive property.</p>
              <p><strong className="text-slate-300">4.2 Delivered Work.</strong> Upon full payment, ownership of all custom code and deliverables produced for your project transfers to you as defined in the SoW.</p>
              <p><strong className="text-slate-300">4.3 Portfolio Rights.</strong> Unless you request otherwise in writing, we reserve the right to reference your project as part of our portfolio, using only publicly available information.</p>
              <p><strong className="text-slate-300">4.4 Third-party Libraries.</strong> Open-source components included in deliverables are subject to their respective licences, which we will disclose upon request.</p>
            </Section>

            <Section title="5. Confidentiality">
              <p>We treat all client information, project details, and business data with strict confidentiality. We do not disclose proprietary information to third parties without your explicit written consent. Where required, we are happy to execute a mutual NDA prior to project discussions.</p>
            </Section>

            <Section title="6. Warranties & Liability">
              <p><strong className="text-slate-300">6.1 No Guarantee of Outcomes.</strong> While we engineer systems to the highest standards, we cannot guarantee specific business outcomes, revenue increases, or search engine rankings as a result of our work.</p>
              <p><strong className="text-slate-300">6.2 Limitation of Liability.</strong> To the maximum extent permitted by law, our total liability for any claim arising from our services is limited to the amount paid for the specific service giving rise to the claim.</p>
              <p><strong className="text-slate-300">6.3 Bugs & Defects.</strong> We provide a warranty period (as defined in each SoW) during which we will fix bugs attributable to our code at no additional cost. Post-warranty fixes are covered under our retainer plans.</p>
            </Section>

            <Section title="7. Website Use">
              <p>You agree not to: scrape, copy, or reproduce our website content without permission; submit false or misleading information via our contact forms; attempt to gain unauthorised access to our systems; use our website for any unlawful purpose.</p>
            </Section>

            <Section title="8. Termination">
              <p>Either party may terminate a project engagement with 14 days written notice. Work completed to the point of termination is billable. Any deposit paid is non-refundable unless we are in material breach of the agreed SoW.</p>
            </Section>

            <Section title="9. Governing Law">
              <p>These terms are governed by applicable law. Any disputes shall first be attempted to be resolved through good-faith negotiation. If unresolved, disputes shall proceed to binding arbitration.</p>
            </Section>

            <Section title="10. Changes to These Terms">
              <p>We may update these terms at any time. Continued use of our services after changes are posted constitutes acceptance. Material changes to active project SoWs require mutual written agreement.</p>
            </Section>

            <Section title="11. Contact">
              <p>Questions about these terms? Email: <a href="mailto:contact@steppingstone.agency" className="text-primary hover:underline">contact@steppingstone.agency</a></p>
            </Section>
          </motion.div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4">
            <Link to="/" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <Link to="/privacy" className="text-sm text-primary hover:underline">View Privacy Policy →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Terms;
