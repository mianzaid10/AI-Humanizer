import { Link } from 'react-router-dom';
import { Check, Zap } from 'lucide-react';

export default function Pricing() {
  return (
    <main className="pt-24 pb-16 px-4">
      <div className="max-w-xl mx-auto text-center">
        <span className="text-xs font-semibold text-[#c084fc] uppercase tracking-wider">Pricing</span>
        <h1 className="font-[Space_Grotesk] text-4xl font-bold mt-4 mb-4">Free AI <span className="gradient-text">Humanizer</span></h1>
        <p className="text-[#94a3b8] mb-10">Use the current writing tool without a paid subscription.</p>
        <div className="card p-8 text-left">
          <Zap className="w-7 h-7 text-[#c084fc] mb-4" />
          <h2 className="text-xl font-semibold">Free</h2>
          <p className="text-4xl font-bold my-4">$0</p>
          <ul className="space-y-4 text-sm text-[#94a3b8] mb-8">
            {['Standard, Aggressive and Academic editing modes', 'No signup required', 'Copy revised text', 'Subject to service availability'].map(feature => (
              <li key={feature} className="flex items-center gap-3"><Check className="w-4 h-4 text-green-500 shrink-0" />{feature}</li>
            ))}
          </ul>
          <Link to="/tools" className="block text-center rounded-xl bg-gradient-to-r from-[#a855f7] to-[#7c3aed] px-6 py-3 font-semibold text-white">Start free</Link>
        </div>
      </div>
    </main>
  );
}
