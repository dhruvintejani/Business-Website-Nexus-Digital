import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import {
  ArrowRightIcon,
  HeartIcon,
  LightbulbIcon,
  TargetIcon,
  UsersIcon,
  ShieldIcon,
  SparklesIcon,
  LinkedInIcon,
  TwitterIcon,
} from '../components/icons/Icons';

const values = [
  {
    icon: LightbulbIcon,
    title: 'Innovation',
    description: 'We stay ahead of the curve, constantly exploring new technologies and methodologies to deliver cutting-edge solutions.',
  },
  {
    icon: HeartIcon,
    title: 'Passion',
    description: 'Every project receives our full dedication. We pour our hearts into creating exceptional digital experiences.',
  },
  {
    icon: ShieldIcon,
    title: 'Integrity',
    description: 'Transparency and honesty guide every interaction. We build trust through clear communication and reliable delivery.',
  },
  {
    icon: UsersIcon,
    title: 'Collaboration',
    description: 'We work closely with our clients as true partners, ensuring their vision is realized at every step.',
  },
  {
    icon: TargetIcon,
    title: 'Excellence',
    description: 'We never settle for mediocrity. Every pixel, every line of code is crafted to meet the highest standards.',
  },
  {
    icon: SparklesIcon,
    title: 'Creativity',
    description: 'Unique challenges require creative solutions. We think outside the box to deliver innovative results.',
  },
];

const team = [
  {
    name: 'Alexandra Reynolds',
    role: 'CEO & Founder',
    bio: 'Visionary leader with 15+ years in digital transformation.',
    avatar: 'AR',
    color: 'from-primary-500 to-primary-600',
  },
  {
    name: 'Marcus Chen',
    role: 'CTO',
    bio: 'Tech innovator passionate about scalable architectures.',
    avatar: 'MC',
    color: 'from-secondary-500 to-secondary-600',
  },
  {
    name: 'Sofia Martinez',
    role: 'Creative Director',
    bio: 'Award-winning designer with an eye for detail.',
    avatar: 'SM',
    color: 'from-pink-500 to-pink-600',
  },
  {
    name: 'James Wilson',
    role: 'Lead Developer',
    bio: 'Full-stack expert building robust applications.',
    avatar: 'JW',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    name: 'Emily Thompson',
    role: 'UX Strategist',
    bio: 'User advocate creating intuitive experiences.',
    avatar: 'ET',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    name: 'David Park',
    role: 'Project Manager',
    bio: 'Ensuring seamless delivery on every project.',
    avatar: 'DP',
    color: 'from-orange-500 to-orange-600',
  },
];

const milestones = [
  { year: '2014', title: 'Founded', description: 'Started with a vision to transform digital experiences' },
  { year: '2016', title: 'First Major Client', description: 'Partnered with Fortune 500 company' },
  { year: '2018', title: '100 Projects', description: 'Milestone of successful project deliveries' },
  { year: '2020', title: 'Global Expansion', description: 'Opened offices in 3 countries' },
  { year: '2022', title: 'Award Winner', description: 'Recognized as Top Digital Agency' },
  { year: '2024', title: '200+ Projects', description: 'Continuing to grow and innovate' },
];

const stats = [
  { value: '200+', label: 'Projects Completed', description: 'Across various industries' },
  { value: '50+', label: 'Happy Clients', description: 'Worldwide partnerships' },
  { value: '15+', label: 'Team Members', description: 'Skilled professionals' },
  { value: '10+', label: 'Years Experience', description: 'Industry expertise' },
];

export function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-100/50 rounded-full blur-3xl -translate-y-1/2" />
        
        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-in-down">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 mb-6">
                About Us
              </span>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-in-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
                We're Building the{' '}
                <span className="text-gradient">Future of Digital</span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-in-up" delay={200}>
              <p className="text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
                Since 2014, we've been helping businesses transform their digital presence 
                with innovative solutions that drive growth, engagement, and success.
              </p>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-in-left">
              <div className="relative">
                <div className="bg-neutral-100 rounded-3xl aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-secondary-600/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center mx-auto mb-6 shadow-2xl">
                        <span className="text-4xl font-bold text-white">N</span>
                      </div>
                      <p className="text-neutral-600 text-lg">
                        Building exceptional digital experiences since 2014
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-neutral-100">
                  <div className="text-3xl font-bold text-primary-600">10+</div>
                  <div className="text-neutral-500">Years of Excellence</div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-secondary-100 text-secondary-700 mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                From Startup to <span className="text-gradient">Industry Leader</span>
              </h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  Nexus Digital was founded in 2014 with a simple yet ambitious mission: 
                  to help businesses thrive in the digital age through exceptional design 
                  and technology.
                </p>
                <p>
                  What started as a small team of passionate designers and developers 
                  has grown into a full-service digital agency, serving clients across 
                  the globe. Our journey has been marked by continuous innovation, 
                  unwavering commitment to quality, and lasting partnerships with our clients.
                </p>
                <p>
                  Today, we're proud to be recognized as one of the leading digital agencies, 
                  having delivered over 200 successful projects for startups, enterprises, 
                  and everything in between.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-neutral-50">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Our Values"
              title={<>The Principles That <span className="text-gradient">Guide Us</span></>}
              subtitle="Our core values shape everything we do, from how we work to how we treat our clients and each other."
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} animation="fade-in-up" delay={index * 100}>
                <Card className="h-full group" gradient>
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary-500/25">
                      <value.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">{value.title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <Container>
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our Impact in Numbers
              </h2>
              <p className="text-xl text-primary-100 max-w-2xl mx-auto">
                A decade of delivering exceptional results for businesses worldwide.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={stat.label} animation="scale-in" delay={index * 100}>
                <div className="text-center p-8 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <div className="text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="text-xl font-semibold text-primary-100 mb-1">{stat.label}</div>
                  <div className="text-sm text-primary-200">{stat.description}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Our Team"
              title={<>Meet the <span className="text-gradient">Experts</span></>}
              subtitle="A talented team of designers, developers, and strategists dedicated to your success."
            />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} animation="fade-in-up" delay={index * 100}>
                <Card className="h-full group">
                  <CardContent className="p-8 text-center">
                    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                      {member.avatar}
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-1">{member.name}</h3>
                    <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                    <p className="text-neutral-500 text-sm mb-4">{member.bio}</p>
                    <div className="flex justify-center gap-3">
                      <a href="#" className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 hover:bg-primary-100 hover:text-primary-600 transition-all duration-200">
                        <LinkedInIcon className="w-5 h-5" />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 hover:bg-primary-100 hover:text-primary-600 transition-all duration-200">
                        <TwitterIcon className="w-5 h-5" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-neutral-50">
        <Container>
          <AnimatedSection>
            <SectionHeading
              badge="Our Journey"
              title={<>Milestones Along <span className="text-gradient">the Way</span></>}
              subtitle="Key moments that have shaped our growth and success over the years."
            />
          </AnimatedSection>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200 -translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <AnimatedSection 
                  key={milestone.year} 
                  animation={index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'} 
                  delay={index * 100}
                >
                  <div className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-100">
                        <div className="text-2xl font-bold text-primary-600 mb-1">{milestone.title}</div>
                        <p className="text-neutral-600">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/30">
                        {milestone.year}
                      </div>
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <Container>
          <AnimatedSection>
            <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-3xl p-12 md:p-20 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Work With Us?
              </h2>
              <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                Join the growing list of businesses that have transformed their digital 
                presence with Nexus Digital.
              </p>
              <Link to="/contact">
                <Button 
                  size="lg" 
                  icon={<ArrowRightIcon className="w-5 h-5" />}
                >
                  Start a Conversation
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </>
  );
}
