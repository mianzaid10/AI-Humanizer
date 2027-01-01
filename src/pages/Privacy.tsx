import { motion } from 'framer-motion';

export default function Privacy() {
  return (
    <div className="pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-12">
          <span className="text-xs font-semibold text-[#c084fc] uppercase tracking-[0.15em] mb-3 block">Legal</span>
          <h1 className="font-[Space_Grotesk] text-3xl sm:text-4xl font-bold mb-4">Privacy <span className="gradient-text">Policy</span></h1>
          <p className="text-sm text-[#64748b]">Last updated: January 1, 2027</p>
        </motion.div>

        <div className="space-y-8 text-sm text-[#94a3b8] leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">1. Introduction</h2>
            <p>Free AI Humanizer ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we handle information when you use our website and services. We believe privacy is a fundamental right, and we have designed our service with privacy at its core.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">2. Text Processing</h2><p>Text submitted to the editor is sent through our backend to Groq for AI processing. Provider retention and processing are subject to its applicable policies. Avoid submitting confidential or personal information. See <a href="https://groq.com/privacy-policy/" className="underline">Groq's privacy policy</a>.</p></section>

          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">3. Information We Collect</h2>
            <p>Information may be processed to operate the service:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li><strong>Usage analytics:</strong> Hosting and service providers may process technical request information.</li>
              <li><strong>Contact information:</strong> Only when you voluntarily submit our contact form</li>
              
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">4. Cookies</h2>
            <p>Cookies or similar technologies may be used for site functionality. If Google advertising is enabled, Google and its partners may use cookies for advertising. See Google’s advertising privacy information at policies.google.com/technologies/ads. You can manage cookies in your browser.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">5. Data Security</h2>
            <p>We aim to protect information in transit, but no internet transmission can be guaranteed completely secure.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">6. GDPR Compliance</h2>
            <p>If you are in the European Union, you have the right to access, correct, or delete your personal data. To exercise these rights, contact us at support@freeaihumanizer.online.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">7. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify users of significant changes via email or a notice on our website.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3">8. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, contact us at support@freeaihumanizer.online.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
