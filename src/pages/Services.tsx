import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { cn } from '../utils/cn';
import {
  ArrowRightIcon,
  CodeIcon,
  PaletteIcon,
  MobileIcon,
  ChartIcon,
  CloudIcon,
  SearchIcon,
  CogIcon,
  CheckIcon,
  RocketIcon,
} from '../components/icons/Icons';

const categories = [
  { id: 'all', name: 'All Services' },
  { id: 'development', name: 'Development' },
  { id: 'design', name: 'Design' },
  { id: 'strategy', name: 'Strategy' },
];

const services = [
  {
    id: 1,
    icon: CodeIcon,
    title: 'Web Development',
    category: 'development',
    description: 'Custom web applications built with modern technologies like React, Next.js, and Node.js for optimal performance.',
    features: ['Custom Web Apps', 'E-commerce Solutions', 'CMS Development', 'API Integration'],
    color: 'from-blue-500 to-blue-600',
    price: 'From $5,000',
  },
  {
    id: 2,
    icon: PaletteIcon,
    title: 'UI/UX Design',
    category: 'design',
    description: 'Beautiful, intuitive interfaces that delight users and drive engagement through thoughtful design.',
    features: ['User Research', 'Wireframing', 'Visual Design', 'Prototyping'],
    color: 'from-purple-500 to-purple-600',
    price: 'From $3,000',
  },
  {
    id: 3,
    icon: MobileIcon,
    title: 'Mobile App Development',
    category: 'development',
    description: 'Native and cross-platform mobile applications that deliver seamless experiences on iOS and Android.',
    features: ['iOS Development', 'Android Development', 'React Native', 'Flutter'],
    color: 'from-pink-500 to-pink-600',
    price: 'From $8,000',
  },
  {
    id: 4,
    icon: ChartIcon,
    title: 'Digital Strategy',
    category: 'strategy',
    description: 'Data-driven strategies that align technology with your business goals for measurable growth.',
    features: ['Market Research', 'Competitive Analysis', 'Roadmap Planning', 'KPI Definition'],
    color: 'from-emerald-500 to-emerald-600',
    price: 'From $2,500',
  },
  {
    id: 5,
    icon: CloudIcon,
    title: 'Cloud Solutions',
    category: 'development',
    description: 'Scalable cloud infrastructure and DevOps practices for reliable, high-performance applications.',
    features: ['AWS & Azure', 'CI/CD Pipelines', 'Serverless', 'Microservices'],
    color: 'from-cyan-500 to-cyan-600',
    price: 'From $4,000',
  },
  {
    id: 6,
    icon: SearchIcon,
    title: 'SEO & Analytics',
    category: 'strategy',
    description: 'Optimize your online presence and gain actionable insights with comprehensive analytics.',
    features: ['SEO Audit', 'Keyword Strategy', 'Analytics Setup', 'Performance Tracking'],
    color: 'from-orange-500 to-orange-600',
    price: 'From $1,500',
  },
  {
    id: 7,
    icon: CogIcon,
    title: 'Maintenance & Support',
    category: 'development',
    description: '24/7 support and maintenance to keep your digital products running smoothly.',
    features: ['Bug Fixes', 'Updates & Patches', 'Performance Optimization', '24/7 Monitoring'],
    color: 'from-slate-500 to-slate-600',
    price: 'From $500/mo',
  },
  {
    id: 8,
    icon: RocketIcon,
    title: 'Brand Identity',
    category: 'design',
    description: 'Complete brand identity design that captures your essence and resonates with your audience.',
    features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Marketing Collateral'],
    color: 'from-rose-500 to-rose-600',
    price: 'From $3,500',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Research',
    description: 'We begin by understanding your business, goals, target audience, and project requirements through in-depth discovery sessions.',
    duration: '1-2 Weeks',
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description: 'Based on our findings, we create a comprehensive strategy with clear milestones, timelines, and deliverables.',
    duration: '1 Week',
  },
  {
    number: '03',
    title: 'Design & Prototyping',
    description: 'Our designers create stunning visual designs and interactive prototypes for your approval before development begins.',
    duration: '2-4 Weeks',
  },
  {
    number: '04',
    title: 'Development & Testing',
    description: 'Our engineers build your solution using best practices, with rigorous testing throughout the development process.',
    duration: '4-12 Weeks',
  },
  {
    number: '05',
    title: 'Launch & Optimization',
    description: 'After final testing, we deploy your project and continue to monitor and optimize for peak performance.',
    duration: '1 Week',
  },
];

export function Services() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices = services.filter(
    (service) => activeCategory === 'all' || service.category === activeCategory
  );

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="absolute top-0 left-1/2 w-[800px] h-[800px] bg-primary-100/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        
        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-in-down">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 mb-6">
                Our Services
              </span>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-in-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
                Comprehensive <span className="text-gradient">Digital Solutions</span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-in-up" delay={200}>
              <p className="text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
                From concept to launch, we provide end-to-end digital services 
                tailored to help your business thrive in the modern digital landscape.
              </p>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Services Section */}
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
                    'px-6 py-3 rounded-xl font-medium transition-all duration-300',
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

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((service, index) => (
              <AnimatedSection key={service.id} animation="scale-in" delay={index * 50}>
                <Card className="h-full group" gradient>
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-500 text-sm mb-4 flex-grow">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-4">
                      {service.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-neutral-600">
                          <CheckIcon className="w-4 h-4 text-primary-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 border-t border-neutral-100">
                      <span className="text-lg font-bold text-primary-600">{service.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Detailed Services */}
      <section className="py-24 bg-neutral-50">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Featured Services"
              title={<>What We Do <span className="text-gradient">Best</span></>}
              subtitle="Deep dive into our core service offerings and how they can transform your business."
            />
          </AnimatedSection>

          <div className="space-y-16">
            {services.slice(0, 3).map((service, index) => (
              <AnimatedSection 
                key={service.id} 
                animation={index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}
              >
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className={`aspect-[4/3] rounded-3xl bg-gradient-to-br ${service.color} p-12 flex items-center justify-center relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/10" />
                      <service.icon className="w-32 h-32 text-white/90 relative z-10" />
                      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />
                      <div className="absolute -top-20 -left-20 w-48 h-48 bg-white/10 rounded-full" />
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <h3 className="text-3xl font-bold text-neutral-900 mb-4">{service.title}</h3>
                    <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                            <CheckIcon className="w-4 h-4 text-green-600" />
                          </div>
                          <span className="text-neutral-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link to="/contact">
                      <Button icon={<ArrowRightIcon className="w-5 h-5" />}>
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Our Process"
              title={<>How We <span className="text-gradient">Work</span></>}
              subtitle="A transparent, collaborative approach that ensures your project's success from start to finish."
            />
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <AnimatedSection key={step.number} animation="fade-in-up" delay={index * 100}>
                <div className="flex gap-6 mb-12 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/30">
                      {step.number}
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gradient-to-b from-primary-300 to-primary-100 mt-4" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex flex-wrap items-center gap-4 mb-2">
                      <h3 className="text-xl font-bold text-neutral-900">{step.title}</h3>
                      <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium">
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-neutral-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing CTA */}
      <section className="py-24 bg-neutral-950">
        <Container>
          <AnimatedSection>
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                Get a customized quote for your project. We offer flexible pricing 
                and payment options to fit your budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button 
                    size="lg" 
                    icon={<ArrowRightIcon className="w-5 h-5" />}
                  >
                    Request a Quote
                  </Button>
                </Link>
                <Link to="/projects">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-neutral-700 text-white hover:bg-neutral-800"
                  >
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </>
  );
}
