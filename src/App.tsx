/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Layout, 
  Cpu, 
  Globe, 
  MessageSquare, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Twitter,
  ExternalLink,
  CheckCircle2,
  Terminal,
  Layers,
  Zap
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center font-display font-bold text-xl">P</div>
          <span className="font-display font-bold text-xl tracking-tight">PORTFOLIO</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
          <button className="bg-brand-primary hover:bg-blue-600 text-white px-5 py-2 rounded-full transition-all">
            Let's Talk
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Zap size={14} /> Available for New Projects
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Engineering <span className="text-gradient">Digital Excellence</span> for Visionary Brands.
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
            Full-stack developer specializing in high-performance web applications, 
            scalable architectures, and seamless user experiences that drive growth.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-primary hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all group">
              View My Work <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-xl font-bold transition-all">
              Download CV
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  alt="Client" 
                  className="w-10 h-10 rounded-full border-2 border-brand-dark"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-yellow-500">
                {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
              </div>
              <p className="text-slate-400">Trusted by 50+ global clients</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 glass-card p-4 aspect-square flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-emerald-500/10" />
             <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10">
                <img 
                  src="https://picsum.photos/seed/tech/800/800" 
                  alt="Developer at work" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-dark via-transparent to-transparent" />
             </div>
             
             {/* Floating Stats */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute top-10 -right-4 glass-card p-4 flex items-center gap-3"
             >
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-400">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <div className="text-xl font-bold">120+</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Projects Done</div>
                </div>
             </motion.div>

             <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 5, repeat: Infinity, delay: 1 }}
               className="absolute bottom-10 -left-4 glass-card p-4 flex items-center gap-3"
             >
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">
                  <Terminal size={24} />
                </div>
                <div>
                  <div className="text-xl font-bold">8+ Yrs</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Experience</div>
                </div>
             </motion.div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Layout className="text-blue-400" />,
      title: "Frontend Development",
      description: "Building responsive, high-performance user interfaces using React, Next.js, and modern CSS frameworks.",
      features: ["Component-based architecture", "Performance optimization", "SEO best practices"]
    },
    {
      icon: <Cpu className="text-emerald-400" />,
      title: "Backend Engineering",
      description: "Designing robust server-side logic, RESTful APIs, and database architectures that scale with your business.",
      features: ["Node.js & Express", "PostgreSQL / MongoDB", "Microservices"]
    },
    {
      icon: <Layers className="text-purple-400" />,
      title: "Full-Stack Solutions",
      description: "End-to-end web application development from initial concept to deployment and maintenance.",
      features: ["Real-time features", "State management", "Cloud infrastructure"]
    },
    {
      icon: <Globe className="text-orange-400" />,
      title: "UI/UX Design",
      description: "Creating intuitive and visually stunning designs that prioritize user experience and brand identity.",
      features: ["Wireframing & Prototyping", "Design systems", "User research"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-slate/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">What I Offer</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Specialized Services</h3>
          <p className="text-slate-400 max-w-2xl mx-auto">
            I leverage the latest technologies to build digital products that are not only 
            beautiful but also functional and scalable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="glass-card p-8 flex flex-col h-full group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-primary/20 transition-colors">
                {React.cloneElement(service.icon as React.ReactElement, { size: 28 })}
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title}</h4>
              <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2 mb-8">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <div className="w-1 h-1 rounded-full bg-brand-primary" /> {f}
                  </li>
                ))}
              </ul>
              <button className="text-sm font-bold flex items-center gap-2 text-brand-primary hover:text-white transition-colors">
                Learn More <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "Fintech Dashboard",
      category: "Web App",
      image: "https://picsum.photos/seed/fintech/600/400",
      tags: ["React", "D3.js", "Tailwind"]
    },
    {
      title: "E-commerce Platform",
      category: "Full Stack",
      image: "https://picsum.photos/seed/shop/600/400",
      tags: ["Next.js", "Stripe", "Prisma"]
    },
    {
      title: "AI Content Generator",
      category: "AI Integration",
      image: "https://picsum.photos/seed/ai/600/400",
      tags: ["OpenAI", "Node.js", "React"]
    }
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">My Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-bold">Featured Projects</h3>
          </div>
          <button className="text-slate-400 hover:text-white flex items-center gap-2 font-medium transition-colors">
            View All Projects <ExternalLink size={18} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-brand-dark p-3 rounded-full">
                    <ExternalLink size={24} />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <h4 className="text-xl font-bold group-hover:text-brand-primary transition-colors">{project.title}</h4>
              <p className="text-slate-400 text-sm">{project.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingCalculator = () => {
  const [pages, setPages] = useState(3);
  const [complexity, setComplexity] = useState(1); // 1: Simple, 2: Medium, 3: Complex
  
  const basePrice = 500;
  const pricePerPage = 150;
  const complexityMultiplier = [1, 1.5, 2.5];
  
  const total = (basePrice + (pages * pricePerPage)) * complexityMultiplier[complexity - 1];

  return (
    <section className="py-24 bg-brand-slate/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="glass-card p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold mb-4">Project Cost Estimator</h3>
            <p className="text-slate-400">Get a quick estimate for your next big idea.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-4">
                  <label className="font-medium">Number of Pages</label>
                  <span className="text-brand-primary font-bold">{pages}</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="15" 
                  value={pages} 
                  onChange={(e) => setPages(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
              </div>
              
              <div>
                <label className="block font-medium mb-4">Project Complexity</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Simple', 'Medium', 'Complex'].map((level, i) => (
                    <button
                      key={level}
                      onClick={() => setComplexity(i + 1)}
                      className={`py-3 rounded-xl text-xs font-bold transition-all border ${complexity === i + 1 ? 'bg-brand-primary border-brand-primary text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-8 text-center border border-white/10">
              <div className="text-sm text-slate-400 uppercase tracking-widest mb-2 font-bold">Estimated Investment</div>
              <div className="text-5xl font-bold text-white mb-4">
                ${total.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 mb-8 leading-relaxed">
                *This is a rough estimate. Final pricing depends on specific requirements and features.
              </p>
              <button className="w-full bg-brand-primary hover:bg-blue-600 text-white py-4 rounded-xl font-bold transition-all">
                Get Detailed Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center font-display font-bold text-lg">P</div>
            <span className="font-display font-bold text-lg tracking-tight">PORTFOLIO</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
          </div>
          
          <p className="text-slate-500 text-sm">
            © 2026 Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <PricingCalculator />
      
      {/* Testimonials Section */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Client Success Stories</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO at TechFlow",
                text: "Working with this developer was a game-changer for our startup. The attention to detail and technical expertise is unmatched."
              },
              {
                name: "Michael Chen",
                role: "Product Manager",
                text: "The communication was seamless, and the final product exceeded our expectations. Highly recommended for complex projects."
              },
              {
                name: "Elena Rodriguez",
                role: "Creative Director",
                text: "A true professional who understands both design and code. The user experience of our new site is phenomenal."
              }
            ].map((t, i) => (
              <div key={i} className="glass-card p-8">
                <div className="flex items-center gap-1 text-yellow-500 mb-6">
                  {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="text-slate-300 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={`https://picsum.photos/seed/client${i}/100/100`} 
                    alt={t.name} 
                    className="w-12 h-12 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card overflow-hidden grid lg:grid-cols-2">
            <div className="p-12 bg-brand-primary text-white">
              <h3 className="text-4xl font-bold mb-6">Ready to start your next project?</h3>
              <p className="text-blue-100 mb-12 text-lg">
                I'm currently accepting new freelance opportunities and would love to hear about your vision.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Globe size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-blue-200">Location</div>
                    <div className="font-bold">Remote / Global</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-blue-200">Email</div>
                    <div className="font-bold">hello@portfolio.com</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 pt-12 border-t border-white/10">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center"><Github size={20} /></div>
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center"><Linkedin size={20} /></div>
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center"><Twitter size={20} /></div>
                </div>
              </div>
            </div>
            
            <div className="p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary focus:outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary focus:outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Subject</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary focus:outline-none transition-all" placeholder="Project Inquiry" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary focus:outline-none transition-all" placeholder="Tell me about your project..."></textarea>
                </div>
                <button className="w-full bg-brand-primary hover:bg-blue-600 text-white py-4 rounded-xl font-bold transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
