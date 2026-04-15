import { motion } from 'motion/react';
import { Mail, MessageSquare, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-brand-primary mb-4">
              Contact
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Let's build something <br />
              <span className="text-brand-gradient">extraordinary</span> together.
            </h3>
            <p className="text-slate-400 text-lg mb-12 max-w-md">
              Have a project in mind? Or just want to say hi? 
              Feel free to reach out and I'll get back to you as soon as possible.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                  <Mail className="w-6 h-6 text-brand-primary group-hover:text-slate-950" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-1">Email Me</div>
                  <a href="mailto:hello@sarahmitchell.com" className="text-xl font-bold hover:text-brand-primary transition-colors">
                    hello@sarahmitchell.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                  <MessageSquare className="w-6 h-6 text-brand-primary group-hover:text-slate-950" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-1">Chat on WhatsApp</div>
                  <a href="#" className="text-xl font-bold hover:text-brand-primary transition-colors">
                    +44 7700 900077
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                  <MapPin className="w-6 h-6 text-brand-primary group-hover:text-slate-950" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-1">Location</div>
                  <div className="text-xl font-bold">London, United Kingdom</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[2.5rem]"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Subject</label>
                <input
                  type="text"
                  placeholder="How can I help you?"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-5 bg-brand-primary text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all group"
              >
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
