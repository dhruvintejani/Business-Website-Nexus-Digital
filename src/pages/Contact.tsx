  import { useState, FormEvent } from 'react';
  import { Container } from '../components/ui/Container';
  import { Button } from '../components/ui/Button';
  import { Card, CardContent } from '../components/ui/Card';
  import { SectionHeading } from '../components/ui/SectionHeading';
  import { AnimatedSection } from '../components/ui/AnimatedSection';
  import { Input, Textarea } from '../components/ui/Input';
  import {
    MailIcon,
    PhoneIcon,
    MapPinIcon,
    ClockIcon,
    ArrowRightIcon,
    CheckIcon,
    LinkedInIcon,
    GlobeIcon,
    GithubIcon
  } from '../components/icons/Icons';

  import emailjs from '@emailjs/browser';
  import { useRef } from 'react';
import { emailjsConfig } from '@/components/data/emailconfig';


  interface FormData {
    name: string;
    email: string;
    company: string;
    phone: string;
    service: string;
    budget: string;
    message: string;
  }

  interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
  }

  const services = [
    'Web Development',
    'UI/UX Design',
    'Mobile App Development',
    'Digital Strategy',
    'E-Commerce',
    'Other',
  ];

  const budgets = [
    'Less than $5,000',
    '$5,000 - $15,000',
    '$15,000 - $50,000',
    '$50,000+',
    'Not sure yet',
  ];

  const contactInfo = [
    {
      icon: MailIcon,
      title: 'Email Us',
      content: 'dhruvintejani58242@gmail.com',
      link: 'mailto:dhruvintejani58242@gmail.com',
    },
    {
      icon: PhoneIcon,
      title: 'Call Us',
      content: '+91 9913871759',
      link: 'tel:+919913871759',
    },
    {
      icon: MapPinIcon,
      title: 'Visit Us',
      content: 'surat, india',
      link: '#',
    },
    {
      icon: ClockIcon,
      title: 'Business Hours',
      content: 'Mon - Fri: 9:00 AM - 6:00 PM IST',
      link: '#',
    },
  ];

  const socialLinks = [
    { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/dhruvin-tejani-3155a1368/', label: 'LinkedIn' },
    { icon: GithubIcon, href: 'https://github.com/dhruvintejani?tab=repositories', label: 'GitHub' },
    { icon: GlobeIcon, href: 'https://portfoliowebsite-six-eta.vercel.app/', label: 'Portfolio' },
    // { icon: TwitterIcon, href: '#', label: 'Twitter' },
    // { icon: FacebookIcon, href: '#', label: 'Facebook' },
    // { icon: InstagramIcon, href: '#', label: 'Instagram' },
  ];

  const faqs = [
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while a complex web application could take 3-6 months. We\'ll provide a detailed timeline during our initial consultation.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer both fixed-price and hourly pricing depending on the project. Fixed pricing works best for well-defined projects, while hourly rates suit ongoing work or projects with evolving requirements.',
    },
    {
      question: 'Do you provide ongoing support?',
      answer: 'Yes! We offer various maintenance and support packages to keep your digital products running smoothly. This includes bug fixes, updates, performance optimization, and 24/7 monitoring.',
    },
  ];

  export function Contact() {
    const [formData, setFormData] = useState<FormData>({
      name: '',
      email: '',
      company: '',
      phone: '',
      service: '',
      budget: '',
      message: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
const lastSentAtRef = useRef<number>(0);

    const validateForm = (): boolean => {
      const newErrors: FormErrors = {};

      if (!formData.name.trim()) {
        newErrors.name = 'Name is required';
      }

      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }

      if (!formData.message.trim()) {
        newErrors.message = 'Message is required';
      } else if (formData.message.trim().length < 20) {
        newErrors.message = 'Message must be at least 20 characters';
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

   const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  if (status === 'loading') return;

  const now = Date.now();
  if (now - lastSentAtRef.current < 4000) return;
  lastSentAtRef.current = now;

  setStatus('loading');

  try {
    const templateParams = {
      name: formData.name.trim(),
      time: new Date().toLocaleString(),
      message: `
Email: ${formData.email}

Phone: ${formData.phone || 'Not provided'}
Company: ${formData.company || 'Not provided'}
Service: ${formData.service || 'Not selected'}
Budget: ${formData.budget || 'Not selected'}

Message:
${formData.message}
      `,
      from_name: formData.name,
      from_email: formData.email,
      reply_to: formData.email,
      to_email: 'dhruvintejani21@gmail.com',
    };

    await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      templateParams,
      emailjsConfig.publicKey
    );

    setStatus('success');

    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      service: '',
      budget: '',
      message: '',
    });

  } catch (error) {
    console.error('EmailJS Error:', error);
    setStatus('error');
  }
};

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    };

    return (
      <>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-mesh" />
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-100/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          
          <Container className="relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <AnimatedSection animation="fade-in-down">
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-primary-100 text-primary-700 mb-6">
                  Get in Touch
                </span>
              </AnimatedSection>
              
              <AnimatedSection animation="fade-in-up" delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
                  Let's Build Something{' '}
                  <span className="text-gradient">Amazing Together</span>
                </h1>
              </AnimatedSection>
              
              <AnimatedSection animation="fade-in-up" delay={200}>
                <p className="text-xl text-neutral-600 leading-relaxed max-w-3xl mx-auto">
                  Ready to start your project? Get in touch with us and let's discuss 
                  how we can help you achieve your digital goals.
                </p>
              </AnimatedSection>
            </div>
          </Container>
        </section>

        {/* Contact Section */}
        <section className="py-24">
          <Container>
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-3">
                <AnimatedSection animation="slide-in-left">
                  <Card className="overflow-visible">
                    <CardContent className="p-8 md:p-10">
{status === 'success' ? (
                          <div className="text-center py-12">
                          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                            <CheckIcon className="w-10 h-10 text-green-600" />
                          </div>
                          <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                            Message Sent Successfully!
                          </h3>
                          <p className="text-neutral-600 mb-6">
                            Thank you for reaching out. We'll get back to you within 24 hours.
                          </p>
<Button onClick={() => setStatus('idle')}>
                              Send Another Message
                          </Button>
                        </div>
                      ) : (
                        <>
                          <h2 className="text-2xl font-bold text-neutral-900 mb-2">
                            Send Us a Message
                          </h2>
                          <p className="text-neutral-600 mb-8">
                            Fill out the form below and we'll get back to you within 24 hours.
                          </p>

                          <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                              <Input
                                label="Full Name *"
                                name="name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                error={errors.name}
                              />
                              <Input
                                label="Email Address *"
                                name="email"
                                type="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                error={errors.email}
                              />
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                              <Input
                                label="Company"
                                name="company"
                                placeholder="Your Company"
                                value={formData.company}
                                onChange={handleChange}
                              />
                              <Input
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                placeholder="+1 (234) 567-890"
                                value={formData.phone}
                                onChange={handleChange}
                              />
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                              <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">
                                  Service Interested In
                                </label>
                                <select
                                  name="service"
                                  value={formData.service}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200"
                                >
                                  <option value="">Select a service</option>
                                  {services.map((service) => (
                                    <option key={service} value={service}>
                                      {service}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">
                                  Budget Range
                                </label>
                                <select
                                  name="budget"
                                  value={formData.budget}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200"
                                >
                                  <option value="">Select budget</option>
                                  {budgets.map((budget) => (
                                    <option key={budget} value={budget}>
                                      {budget}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <Textarea
                              label="Project Details *"
                              name="message"
                              rows={5}
                              placeholder="Tell us about your project, goals, and timeline..."
                              value={formData.message}
                              onChange={handleChange}
                              error={errors.message}
                            />

                            <Button
                              type="submit"
                              size="lg"
                              className="w-full"
                             disabled={status === 'loading'}
icon={status !== 'loading' && <ArrowRightIcon className="w-5 h-5" />}
>
{status === 'loading' ? 'Sending...' : 'Send Message'}
                            </Button>
                          </form>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </AnimatedSection>
              </div>

              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-6">
                <AnimatedSection animation="slide-in-right">
                  <h2 className="text-2xl font-bold text-neutral-900 mb-6">
                    Contact Information
                  </h2>
                </AnimatedSection>

                {contactInfo.map((info, index) => (
                  <AnimatedSection key={info.title} animation="fade-in-up" delay={index * 100}>
                    <a
                      href={info.link}
                      className="flex items-start gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-primary-50 transition-colors duration-200 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:bg-primary-100 transition-colors">
                        <info.icon className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-neutral-900 mb-1">{info.title}</div>
                        <div className="text-neutral-600 text-sm">{info.content}</div>
                      </div>
                    </a>
                  </AnimatedSection>
                ))}

                {/* Social Links */}
                <AnimatedSection animation="fade-in-up" delay={400}>
                  <div className="pt-6">
                    <h3 className="font-semibold text-neutral-900 mb-4">Follow Us</h3>
                    <div className="flex gap-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-500 hover:bg-primary-600 hover:text-white transition-all duration-300"
                        >
                          <social.icon className="w-5 h-5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>

                {/* Map Placeholder */}
                <AnimatedSection animation="fade-in-up" delay={500}>
                  <div className="mt-8 rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                      <div className="text-center">
                        <MapPinIcon className="w-12 h-12 text-primary-500 mx-auto mb-3" />
                        <p className="text-neutral-600 font-medium">Surat, India</p>
                        <p className="text-neutral-500 text-sm"></p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-neutral-50">
          <Container>
            <AnimatedSection>
              <SectionHeading
                badge="FAQ"
                title={<>Frequently Asked <span className="text-gradient">Questions</span></>}
                subtitle="Find answers to common questions about our services and process."
              />
            </AnimatedSection>

            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <AnimatedSection key={faq.question} animation="fade-in-up" delay={index * 100}>
                  <Card gradient>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-neutral-900 mb-3">{faq.question}</h3>
                      <p className="text-neutral-600 leading-relaxed">{faq.answer}</p>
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
              <div className="bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Prefer a Quick Call?
                  </h2>
                  <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
                    Schedule a free 30-minute consultation call with our team to discuss 
                    your project requirements.
                  </p>
                  <a href="tel:+919913871759">
                    <Button 
                      size="lg" 
                      icon={<PhoneIcon className="w-5 h-5" />}
                      iconPosition="left"
                    >
                      +91 9913871759
                    </Button>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </Container>
        </section>
      </>
    );
  }
