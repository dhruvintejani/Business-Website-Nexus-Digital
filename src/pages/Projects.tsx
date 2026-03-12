import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { cn } from '../utils/cn';
import { ArrowRightIcon, GlobeIcon } from '../components/icons/Icons';

const categories = [
  { id: 'all', name: 'All Projects' },
  { id: 'web', name: 'Web Development' },
  { id: 'mobile', name: 'Mobile Apps' },
  { id: 'ecommerce', name: 'E-Commerce' },
  { id: 'branding', name: 'Branding' },
];

const projects = [
  {
    id: 1,
    title: 'TechFlow SaaS Platform',
    category: 'web',
    description: 'A comprehensive project management platform serving 10,000+ teams worldwide with real-time collaboration features.',
    image: 'from-blue-500 via-blue-600 to-indigo-700',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    results: ['300% increase in user engagement', '50% reduction in churn rate'],
    client: 'TechFlow Inc.',
  },
  {
    id: 2,
    title: 'StyleHub E-Commerce',
    category: 'ecommerce',
    description: 'Premium fashion e-commerce platform with AI-powered recommendations and seamless checkout experience.',
    image: 'from-pink-500 via-rose-500 to-red-600',
    tags: ['Next.js', 'Shopify', 'Stripe'],
    results: ['$2M+ in monthly revenue', '45% increase in conversions'],
    client: 'StyleHub Fashion',
  },
  {
    id: 3,
    title: 'HealthTrack Mobile App',
    category: 'mobile',
    description: 'Health and fitness tracking app with personalized workout plans and nutrition guidance.',
    image: 'from-emerald-500 via-green-500 to-teal-600',
    tags: ['React Native', 'Firebase', 'ML'],
    results: ['500K+ downloads', '4.8 star rating'],
    client: 'HealthTrack Co.',
  },
  {
    id: 4,
    title: 'Finova Banking App',
    category: 'mobile',
    description: 'Modern mobile banking application with biometric security and instant transfers.',
    image: 'from-violet-500 via-purple-500 to-fuchsia-600',
    tags: ['Flutter', 'AWS', 'Blockchain'],
    results: ['1M+ active users', '99.9% uptime'],
    client: 'Finova Bank',
  },
  {
    id: 5,
    title: 'EcoMart Marketplace',
    category: 'ecommerce',
    description: 'Sustainable products marketplace connecting eco-conscious consumers with ethical brands.',
    image: 'from-lime-500 via-green-500 to-emerald-600',
    tags: ['Vue.js', 'Django', 'PostgreSQL'],
    results: ['200+ partner brands', '35K monthly orders'],
    client: 'EcoMart Global',
  },
  {
    id: 6,
    title: 'Nexus Brand Identity',
    category: 'branding',
    description: 'Complete brand identity design including logo, guidelines, and marketing materials.',
    image: 'from-orange-500 via-amber-500 to-yellow-600',
    tags: ['Brand Strategy', 'Visual Design', 'Guidelines'],
    results: ['40% brand recognition increase', 'Award-winning design'],
    client: 'Nexus Ventures',
  },
  {
    id: 7,
    title: 'LearnPro EdTech Platform',
    category: 'web',
    description: 'Online learning platform with live classes, progress tracking, and certification programs.',
    image: 'from-cyan-500 via-sky-500 to-blue-600',
    tags: ['React', 'WebRTC', 'MongoDB'],
    results: ['100K+ students enrolled', '95% completion rate'],
    client: 'LearnPro Education',
  },
  {
    id: 8,
    title: 'TravelMate App',
    category: 'mobile',
    description: 'All-in-one travel companion app with bookings, itineraries, and local recommendations.',
    image: 'from-red-500 via-orange-500 to-amber-500',
    tags: ['Swift', 'Kotlin', 'Google Maps'],
    results: ['Featured in App Store', '250K+ trips planned'],
    client: 'TravelMate Inc.',
  },
];

const testimonials = [
  {
    quote: "Nexus Digital delivered beyond our expectations. The platform they built has transformed how we serve our customers.",
    author: 'Jennifer Walsh',
    role: 'CEO, TechFlow Inc.',
    project: 'TechFlow SaaS Platform',
  },
  {
    quote: "Their attention to detail and technical expertise resulted in an e-commerce platform that our customers love.",
    author: 'Marcus Chen',
    role: 'Founder, StyleHub',
    project: 'StyleHub E-Commerce',
  },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'all' || project.category === activeCategory
  );

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary-100/40 rounded-full blur-3xl translate-y-1/2" />
        
        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-in-down">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 mb-6">
                Our Portfolio
              </span>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-in-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
                Projects That <span className="text-gradient">Make an Impact</span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-in-up" delay={200}>
              <p className="text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
                Explore our portfolio of successful projects that have helped 
                businesses achieve their digital goals and drive real results.
              </p>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Projects Section */}
      <section className="py-24">
        <Container>
          {/* Category Filter */}
          <AnimatedSection className="mb-12">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    'px-6 py-3 cursor-pointer rounded-xl font-medium transition-all duration-300',
                    activeCategory === category.id
                      ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  )}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <AnimatedSection key={project.id} animation="fade-in-up" delay={index * 100}>
                <Card 
                  className="h-full overflow-hidden group cursor-pointer"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  {/* Project Image */}
                  <div className={`aspect-[16/10] bg-gradient-to-br ${project.image} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                    
                    {/* Overlay Content */}
                    <div className={cn(
                      'absolute inset-0 flex items-center justify-center transition-all duration-300',
                      hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="text-center text-white p-6">
                        <GlobeIcon className="w-12 h-12 mx-auto mb-4" />
                        <p className="text-lg font-medium">View Case Study</p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="text-sm text-primary-600 font-medium mb-2">{project.client}</div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neutral-600 mb-4">{project.description}</p>
                    
                    {/* Results */}
                    <div className="pt-4 border-t border-neutral-100">
                      <div className="text-sm font-semibold text-neutral-900 mb-2">Key Results:</div>
                      <ul className="space-y-1">
                        {project.results.map((result) => (
                          <li key={result} className="text-sm text-neutral-500 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Case Study Highlights */}
      <section className="py-24 bg-neutral-50">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Featured Case Study"
              title={<>Deep Dive: <span className="text-gradient">TechFlow Platform</span></>}
              subtitle="See how we transformed TechFlow's vision into a market-leading SaaS platform."
            />
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-in-left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 p-8 flex items-end">
                  <div className="absolute inset-0 rounded-3xl overflow-hidden">
                    <div className="absolute top-8 left-8 right-8 bottom-8 bg-white/10 rounded-2xl backdrop-blur-sm" />
                  </div>
                  <div className="relative z-10 text-white">
                    <div className="text-sm font-medium text-blue-200 mb-2">TechFlow Inc.</div>
                    <div className="text-2xl font-bold">Project Management Platform</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">The Challenge</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    TechFlow needed a modern, scalable project management platform to compete 
                    with established players while offering unique real-time collaboration features.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">Our Solution</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    We built a custom platform using React and Node.js with real-time 
                    synchronization, intuitive UI, and seamless third-party integrations.
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-white rounded-xl p-4 border border-neutral-200">
                    <div className="text-2xl font-bold text-primary-600">300%</div>
                    <div className="text-sm text-neutral-500">User Engagement</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-neutral-200">
                    <div className="text-2xl font-bold text-primary-600">50%</div>
                    <div className="text-sm text-neutral-500">Churn Reduction</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-neutral-200">
                    <div className="text-2xl font-bold text-primary-600">10K+</div>
                    <div className="text-sm text-neutral-500">Active Teams</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Client Feedback"
              title={<>What Our <span className="text-gradient">Clients Say</span></>}
              subtitle="Hear directly from the people behind these successful projects."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.author} animation="fade-in-up" delay={index * 100}>
                <Card className="h-full" gradient>
                  <CardContent className="p-8">
                    <div className="text-sm text-primary-600 font-medium mb-4">{testimonial.project}</div>
                    <p className="text-lg text-neutral-700 leading-relaxed mb-6 italic">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold">
                        {testimonial.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-semibold text-neutral-900">{testimonial.author}</div>
                        <div className="text-sm text-neutral-500">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900">
        <Container>
          <AnimatedSection>
            <div className="text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                Let's create something amazing together. Get in touch to discuss 
                your project and see how we can help.
              </p>
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="bg-white text-primary-700 hover:bg-neutral-100"
                  icon={<ArrowRightIcon className="w-5 h-5" />}
                >
                  Start Your Project
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </>
  );
}
