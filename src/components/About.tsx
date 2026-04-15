import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] glass p-2">
              <img
                src="https://picsum.photos/seed/sarah/800/1000"
                alt="Sarah Mitchell"
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl -z-10" />
            
            <div className="absolute top-1/2 -right-8 glass p-6 rounded-2xl hidden md:block">
              <div className="text-3xl font-display font-bold text-brand-primary">8+</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Years of Experience</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-brand-primary mb-4">
              About Me
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Designing with purpose, <br />
              <span className="text-slate-500">driven by results.</span>
            </h3>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                Hello! I'm Sarah Mitchell, a multi-disciplinary designer with a passion for 
                creating digital products that are not only beautiful but also highly functional. 
                With over 8 years of experience in the industry, I've had the privilege of 
                working with startups and Fortune 500 companies alike.
              </p>
              <p>
                My approach is rooted in user-centric design principles. I believe that the 
                best designs come from a deep understanding of the user's needs and business 
                objectives. I don't just make things look good; I make them work for your users.
              </p>
              <p>
                When I'm not designing, you can find me exploring the latest tech trends, 
                mentoring junior designers, or enjoying a good cup of coffee in one of 
                London's many cafes.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold mb-4">Core Skills</h4>
                <ul className="space-y-2 text-slate-500 font-medium">
                  <li>• UI/UX Design</li>
                  <li>• Product Strategy</li>
                  <li>• Design Systems</li>
                  <li>• UX Research</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Tools</h4>
                <ul className="space-y-2 text-slate-500 font-medium">
                  <li>• Figma</li>
                  <li>• Adobe Creative Suite</li>
                  <li>• Framer / Webflow</li>
                  <li>• React / Tailwind</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
