import { motion } from 'motion/react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Lumina SaaS Dashboard',
    category: 'Product Design / Web App',
    image: 'https://picsum.photos/seed/lumina/1200/800',
    link: '#',
    color: 'from-blue-500/20 to-indigo-500/20',
  },
  {
    title: 'Velo E-commerce',
    category: 'Mobile App / UI Design',
    image: 'https://picsum.photos/seed/velo/1200/800',
    link: '#',
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    title: 'Aura Health App',
    category: 'UX Research / iOS App',
    image: 'https://picsum.photos/seed/aura/1200/800',
    link: '#',
    color: 'from-purple-500/20 to-pink-500/20',
  },
  {
    title: 'Nexus Crypto Wallet',
    category: 'Fintech / Branding',
    image: 'https://picsum.photos/seed/nexus/1200/800',
    link: '#',
    color: 'from-orange-500/20 to-red-500/20',
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest uppercase text-brand-primary mb-4">
              Selected Work
            </h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold leading-tight">
              A collection of projects that <br />
              <span className="text-slate-500">define my craft.</span>
            </h3>
          </div>
          <a
            href="#"
            className="group flex items-center gap-2 text-white font-bold hover:text-brand-primary transition-colors"
          >
            View All Projects
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className={`relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-gradient-to-br ${project.color}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute bottom-6 right-6 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="p-4 glass rounded-full">
                    <ExternalLink className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                  {project.category}
                </div>
                <h4 className="text-2xl font-display font-bold group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
