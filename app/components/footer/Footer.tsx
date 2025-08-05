import Link from 'next/link';
import { FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    {
      title: 'Explore',
      links: [
        { name: 'Home', href: '/' },
        { name: 'Categories', href: '/categories' },
        { name: 'Popular', href: '/popular' },
        { name: 'Latest', href: '/latest' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'FAQs', href: '/faqs' },
        { name: 'Privacy Policy', href: '/privacy' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { name: 'Twitter', href: 'https://twitter.com/dailydoseofai', icon: <FaTwitter /> },
        { name: 'GitHub', href: 'https://github.com/dailydoseofai', icon: <FaGithub /> },
        { name: 'LinkedIn', href: 'https://linkedin.com/company/dailydoseofai', icon: <FaLinkedin /> },
      ],
    },
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Logo and description */}
          <div className="space-y-8 xl:col-span-1">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Daily Dose of AI
              </span>
            </div>
            <p className="text-gray-500 text-base">
              Your daily source for AI news, tutorials, and insights. Stay updated with the latest in artificial intelligence.
            </p>
            <div className="flex space-x-6">
              {footerLinks[2].links.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-500"
                >
                  <span className="sr-only">{item.name}</span>
                  <span className="h-6 w-6 flex items-center justify-center">
                    {item.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer links */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            {footerLinks.slice(0, 2).map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-4">
                  {section.links.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-base text-gray-500 hover:text-blue-600"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-400 text-center">
            &copy; {currentYear} Daily Dose of AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
