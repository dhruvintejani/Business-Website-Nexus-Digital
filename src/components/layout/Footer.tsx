import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { LinkedInIcon, MailIcon, PhoneIcon, MapPinIcon, GlobeIcon, GithubIcon } from '../icons/Icons';

const footerLinks = {
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/about' },
    { name: 'Careers', path: '/contact' },
    { name: 'News', path: '/about' },
  ],
  services: [
    { name: 'Web Development', path: '/services' },
    { name: 'UI/UX Design', path: '/services' },
    { name: 'Mobile Apps', path: '/services' },
    { name: 'Digital Strategy', path: '/services' },
  ],
  resources: [
    { name: 'Projects', path: '/projects' },
    { name: 'Case Studies', path: '/projects' },
    { name: 'Blog', path: '/about' },
    { name: 'FAQ', path: '/contact' },
  ],
};

const socialLinks = [
    { icon: LinkedInIcon, href: 'https://www.linkedin.com/in/dhruvin-tejani-3155a1368/', label: 'LinkedIn' },
    { icon: GithubIcon, href: 'https://github.com/dhruvintejani?tab=repositories', label: 'GitHub' },
    { icon: GlobeIcon, href: 'https://portfoliowebsite-six-eta.vercel.app/', label: 'Portfolio' }, 
    // { icon: TwitterIcon, href: '#', label: 'Twitter' },
  // { icon: FacebookIcon, href: '#', label: 'Facebook' },
  // { icon: InstagramIcon, href: '#', label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      {/* Main Footer */}
      <div className="pt-20 pb-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
                <span className="text-xl font-bold text-white">
                  Nexus<span className="text-primary-400">Digital</span>
                </span>
              </Link>
              <p className="text-neutral-400 leading-relaxed mb-6 max-w-sm">
                We craft premium digital experiences that transform businesses 
                and drive measurable results. Let's build something amazing together.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-primary-600 hover:text-white transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="mailto:dhruvintejani58242@gmail.com"
                    className="flex items-start gap-3 text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    <MailIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>dhruvintejani58242@gmail</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919913871759"
                    className="flex items-start gap-3 text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    <PhoneIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>+91 9913871759</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-neutral-400">
                    <MapPinIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>Mota Varachha<br />Surat, India</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <Container>
          <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-500 text-sm">
              © {new Date().getFullYear()} Nexus Digital. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/contact" className="text-neutral-500 hover:text-primary-400 text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/contact" className="text-neutral-500 hover:text-primary-400 text-sm transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
