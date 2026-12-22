import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Shield, Zap } from 'lucide-react';
import Counter from './Counter';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden bg-[#d9f1e4]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-4">About MartBusy</h2>
            <h3 className="text-4xl md:text-5xl font-black font-display mb-8 leading-tight text-slate-900 transition-colors">
              We Don&apos;t Just Build Stores, <br />
              <span className="text-emerald-700">We Build Belief.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed transition-colors">
              MartBusy connects your online store with BUSY Accounting. Customers see their own prices and available stock, while your team handles orders without entering the same details twice.
            </p>
            
            <div className="grid grid-cols-3 divide-x divide-emerald-800/20 border-t border-emerald-800/20 pt-6 text-center">
              <div>
                <p className="text-xl sm:text-3xl font-black text-[#073c32]"><Counter value={2500} suffix="+" /></p>
                <p className="mt-1 px-1 text-xs sm:text-sm text-emerald-950/80">Successful Stores</p>
              </div>
              <div>
                <p className="text-xl sm:text-3xl font-black text-[#073c32]"><Counter value={45} /></p>
                <p className="mt-1 px-1 text-xs sm:text-sm text-emerald-950/80">Global Reach</p>
              </div>
              <div>
                <p className="text-xl sm:text-3xl font-black text-[#073c32]"><Counter value={180} suffix="%" /></p>
                <p className="mt-1 px-1 text-xs sm:text-sm text-emerald-950/80">Customer Growth</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="space-y-4 md:pt-12">
              <div className="glass p-8 rounded-[2rem] border-emerald-50 hover:border-emerald-200 transition-colors shadow-sm">
                <Rocket className="w-10 h-10 text-emerald-500 mb-4" />
                <h4 className="text-xl font-bold mb-2 text-slate-900">Rapid Growth</h4>
                <p className="mt-1 px-1 text-xs sm:text-sm text-emerald-950/80">Scale your operations globally with our cloud-native infrastructure.</p>
              </div>
              <div className="glass p-8 rounded-[2rem] border-emerald-50 hover:border-emerald-200 transition-colors shadow-sm">
                <Zap className="w-10 h-10 text-emerald-600 mb-4" />
                <h4 className="text-xl font-bold mb-2 text-slate-900">Ultra-Fast</h4>
                <p className="mt-1 px-1 text-xs sm:text-sm text-emerald-950/80">Lightning-fast load times specifically tuned for conversion optimization.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="glass p-8 rounded-[2rem] border-emerald-50 hover:border-emerald-200 transition-colors shadow-sm">
                <Shield className="w-10 h-10 text-emerald-700 mb-4" />
                <h4 className="text-xl font-bold mb-2 text-slate-900">Full Security</h4>
                <p className="mt-1 px-1 text-xs sm:text-sm text-emerald-950/80">Enterprise-grade security and fraud protection at every touchpoint.</p>
              </div>
              <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-[2rem] flex items-center justify-center text-center shadow-lg">
                <h4 className="text-3xl font-black text-white leading-tight">Your Success is Our Priority.</h4>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
