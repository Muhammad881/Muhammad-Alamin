import { motion } from 'motion/react';
import { Layout, Smartphone, Search, Palette, Zap, Code } from 'lucide-react';

const services = [
  {
    title: 'UI Design',
    description: 'Creating visually stunning and high-fidelity interfaces that align with your brand identity.',
    icon: Palette,
  },
  {
    title: 'UX Research',
    description: 'Deep diving into user behavior and needs to build products that solve real problems.',
    icon: Search,
  },
  {
    title: 'Mobile Apps',
    description: 'Designing seamless mobile experiences for iOS and Android that users love to use.',
    icon: Smartphone,
  },
  {
    title: 'Web Design',
    description: 'Responsive, modern websites that convert visitors into customers and look great on all devices.',
    icon: Layout,
  },
  {
    title: 'Prototyping',
    description: 'Building interactive prototypes to test ideas and validate user flows before development.',
    icon: Zap,
  },
  {
    title: 'Design Systems',
    description: 'Creating scalable and consistent design systems that empower your team to build faster.',
    icon: Code,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-widest uppercase text-brand-primary mb-4">
            Services
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
            How I can help you <br />
            <span className="text-slate-500">grow your business.</span>
          </h3>
          <p className="text-slate-400 text-lg">
            I offer a full range of design services to help you build better products, 
            from initial research to final high-fidelity designs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 glass rounded-3xl hover:border-brand-primary/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-slate-950 transition-colors">
                <service.icon className="w-6 h-6 text-brand-primary group-hover:text-inherit" />
              </div>
              <h4 className="text-xl font-display font-bold mb-4">{service.title}</h4>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
