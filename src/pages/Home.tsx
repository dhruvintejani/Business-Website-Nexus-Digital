import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import {
  ArrowRightIcon,
  CodeIcon,
  PaletteIcon,
  RocketIcon,
  ChartIcon,
  CheckIcon,
  StarIcon,
  QuoteIcon,
  MobileIcon,
  CloudIcon,
  SearchIcon,
} from '../components/icons/Icons';

const services = [
  {
    icon: CodeIcon,
    title: 'Web Development',
    description: 'Custom web applications built with cutting-edge technologies for optimal performance and scalability.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: PaletteIcon,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that delight users and drive engagement across all platforms.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: MobileIcon,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that deliver seamless experiences on any device.',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: ChartIcon,
    title: 'Digital Strategy',
    description: 'Data-driven strategies that align technology with your business goals for measurable growth.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: CloudIcon,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and DevOps practices for reliable, high-performance applications.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: SearchIcon,
    title: 'SEO & Analytics',
    description: 'Optimize your online presence and gain insights with comprehensive analytics solutions.',
    color: 'from-orange-500 to-orange-600',
  },
];

const features = [
  'Expert team with 10+ years experience',
  'Agile development methodology',
  'Transparent communication & reporting',
  '24/7 support & maintenance',
  'Competitive pricing',
  'On-time delivery guarantee',
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We dive deep into your business goals, target audience, and project requirements to create a solid foundation.',
  },
  {
    step: '02',
    title: 'Strategy',
    description: 'Our team crafts a comprehensive roadmap with clear milestones, timelines, and deliverables.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'We create stunning visual designs and prototypes that bring your vision to life before development begins.',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Our engineers build your solution using best practices, clean code, and cutting-edge technologies.',
  },
  {
    step: '05',
    title: 'Launch',
    description: 'After rigorous testing, we deploy your project and ensure a smooth, successful launch.',
  },
];

const testimonials = [
  {
    quote: "Nexus Digital transformed our online presence completely. Their attention to detail and commitment to excellence resulted in a 200% increase in our conversion rates.",
    author: 'Sarah Mitchell',
    role: 'CEO, TechStart Inc.',
    avatar: 'SM',
  },
  {
    quote: "Working with the Nexus team was an absolute pleasure. They delivered our e-commerce platform ahead of schedule and exceeded all our expectations.",
    author: 'Michael Chen',
    role: 'Founder, StyleHub',
    avatar: 'MC',
  },
  {
    quote: "The level of professionalism and technical expertise is unmatched. They truly understand how to create digital experiences that drive business results.",
    author: 'Emily Rodriguez',
    role: 'Marketing Director, GrowthCo',
    avatar: 'ER',
  },
];

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '50+', label: 'Happy Clients' },
  { value: '15+', label: 'Team Members' },
  { value: '98%', label: 'Client Satisfaction' },
];

export function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary-200/30 rounded-full blur-3xl" />
        
        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="text-center lg:text-left">
              <AnimatedSection animation="fade-in-down">
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 mb-6">
                  <RocketIcon className="w-4 h-4 mr-2" />
                  Award-Winning Digital Agency
                </span>
              </AnimatedSection>
              
              <AnimatedSection animation="fade-in-up" delay={100}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 leading-tight mb-6">
                  We Build{' '}
                  <span className="text-gradient">Premium</span>{' '}
                  Digital Experiences
                </h1>
              </AnimatedSection>
              
              <AnimatedSection animation="fade-in-up" delay={200}>
                <p className="text-lg md:text-xl text-neutral-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                  Transform your business with stunning websites, powerful applications, 
                  and strategic digital solutions that drive real results.
                </p>
              </AnimatedSection>
              
              <AnimatedSection animation="fade-in-up" delay={300}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link to="/contact">
                    <Button size="lg" icon={<ArrowRightIcon className="w-5 h-5" />}>
                      Start Your Project
                    </Button>
                  </Link>
                  <Link to="/projects">
                    <Button variant="outline" size="lg">
                      View Our Work
                    </Button>
                  </Link>
                </div>
              </AnimatedSection>

              {/* Stats */}
              <AnimatedSection animation="fade-in-up" delay={400}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-12 border-t border-neutral-200">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center lg:text-left">
                      <div className="text-2xl md:text-3xl font-bold text-primary-600">{stat.value}</div>
                      <div className="text-sm text-neutral-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Hero Visual */}
            <AnimatedSection animation="scale-in" delay={200} className="hidden lg:block">
              <div className="relative">
                {/* Main Card */}
                <div className="bg-white rounded-3xl shadow-2xl shadow-neutral-900/10 p-8 border border-neutral-100">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="space-y-4">
                    <div className="h-8 bg-gradient-to-r from-primary-100 to-primary-50 rounded-lg w-3/4" />
                    <div className="h-4 bg-neutral-100 rounded w-full" />
                    <div className="h-4 bg-neutral-100 rounded w-5/6" />
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl" />
                      <div className="h-24 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl" />
                    </div>
                    <div className="h-4 bg-neutral-100 rounded w-2/3" />
                    <div className="h-10 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg w-1/2" />
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-neutral-900">Project Complete</div>
                      <div className="text-xs text-neutral-500">Deployed successfully</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '2s' }}>
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                    ))}
                  </div>
                  <div className="text-sm font-medium text-neutral-700 mt-1">5.0 Client Rating</div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-neutral-50">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Our Services"
              title={<>Everything You Need to <span className="text-gradient">Succeed Online</span></>}
              subtitle="From concept to launch, we provide comprehensive digital solutions tailored to your unique business needs."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} animation="fade-in-up" delay={index * 100}>
                <Card className="h-full group" gradient>
                  <CardContent className="p-8">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" icon={<ArrowRightIcon className="w-5 h-5" />}>
                Explore All Services
              </Button>
            </Link>
          </AnimatedSection>
        </Container>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-in-left">
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-12 text-white">
                  <h3 className="text-3xl font-bold mb-4">10+ Years of Excellence</h3>
                  <p className="text-primary-100 leading-relaxed mb-8">
                    We've helped hundreds of businesses transform their digital presence 
                    and achieve remarkable growth through innovative solutions.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-4xl font-bold">200+</div>
                      <div className="text-primary-200">Projects</div>
                    </div>
                    <div>
                      <div className="text-4xl font-bold">98%</div>
                      <div className="text-primary-200">Satisfaction</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-8 -right-8 w-full h-full bg-secondary-100 rounded-3xl -z-10" />
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Partner with a Team That{' '}
                <span className="text-gradient">Delivers Results</span>
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                We combine creative excellence with technical expertise to deliver 
                digital solutions that not only look stunning but drive measurable business outcomes.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckIcon className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-neutral-700">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link to="/about">
                  <Button icon={<ArrowRightIcon className="w-5 h-5" />}>
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-neutral-950 text-white overflow-hidden">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Our Process"
              title={<>How We Bring Your <span className="text-primary-400">Vision to Life</span></>}
              subtitle="A proven methodology that ensures every project is delivered on time, on budget, and beyond expectations."
              className="text-white [&_p]:text-neutral-400"
            />
          </AnimatedSection>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-600/0 via-primary-600 to-primary-600/0 -translate-y-1/2" />
            
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <AnimatedSection key={step.step} animation="fade-in-up" delay={index * 100}>
                  <div className="relative text-center group">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300 relative z-10">
                      <span className="text-xl font-bold">{step.step}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Testimonials"
              title={<>What Our <span className="text-gradient">Clients Say</span></>}
              subtitle="Don't just take our word for it. Here's what our clients have to say about working with us."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.author} animation="fade-in-up" delay={index * 100}>
                <Card className="h-full" gradient>
                  <CardContent className="p-8">
                    <QuoteIcon className="w-10 h-10 text-primary-200 mb-4" />
                    <p className="text-neutral-700 leading-relaxed mb-6">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-4 pt-4 border-t border-neutral-100">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold">
                        {testimonial.avatar}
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
      <section className="py-24">
        <Container>
          <AnimatedSection>
            <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 rounded-3xl p-12 md:p-20 text-center overflow-hidden">
              {/* Background Elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                  Ready to Start Your Project?
                </h2>
                <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                  Let's discuss how we can help you achieve your digital goals. 
                  Get a free consultation today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button
                      size="lg"
                      className="bg-white text-primary-700 hover:bg-neutral-100 shadow-xl"
                      icon={<ArrowRightIcon className="w-5 h-5" />}
                    >
                      Get Free Consultation
                    </Button>
                  </Link>
                  <Link to="/projects">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      View Our Portfolio
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </>
  );
}
