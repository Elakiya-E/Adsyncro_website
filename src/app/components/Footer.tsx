import { Link } from 'react-router-dom';
import { motion, Variants } from 'motion/react';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import adsyncroLogoFinal from '../../assets/adsyncro-logo-final.png';
import { useState } from 'react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <footer className="bg-white/40 backdrop-blur-md border-t border-white/50 text-[#102028] relative overflow-hidden">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1fb57a] via-[#16a5b2] to-[#1fb57a] opacity-80"></div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info & Newsletter */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div
              className="mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <img src={adsyncroLogoFinal} alt="AdSyncro" className="h-10 w-auto" />
            </motion.div>
            <p className="text-gray-600 leading-relaxed">
              Empowering sustainable growth through AI-driven marketing and compliance-ready automation.
            </p>

            {/* Newsletter Mini-Section */}
            <div className="pt-4">
              <h5 className="font-semibold text-sm mb-3 text-[#102028]">Stay Updated</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#1fb57a] transition-shadow shadow-sm"
                />
                <button className="bg-[#1fb57a] text-white p-2 rounded-lg hover:bg-[#1a9d69] transition-colors shadow-md">
                  <ArrowUp className="w-4 h-4 rotate-45" />
                </button>
              </div>
            </div>

            <div className="flex space-x-4 pt-2">
              {[
                {
                  id: 'instagram',
                  href: 'https://www.instagram.com/adsyncro_?igsh=NncxNGJ5MW9qa2Fz&utm_source=qr',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                      <defs>
                        <linearGradient id="insta-gradient-2" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                          <stop offset="0" stopColor="#E1306C" />
                          <stop offset="0.5" stopColor="#F77737" />
                          <stop offset="1" stopColor="#FCAF45" />
                        </linearGradient>
                      </defs>
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0z" fill="url(#insta-gradient-2)" />
                      <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zM18.406 5.594a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" fill="url(#insta-gradient-2)" />
                    </svg>
                  )
                },
                {
                  id: 'linkedin',
                  href: '#',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="#0077B5" />
                    </svg>
                  )
                },
                {
                  id: 'twitter',
                  href: '#',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                      <path d="M22.46 6.003c.77.243 1.439.011 2.04-.492-.124.582-.475 1.054-.925 1.431.002.086.003.172.003.259 0 2.895-1.127 5.562-3.056 7.476-2.031 2.015-4.706 3.092-7.556 3.072-3.15-.018-5.787-1.036-8.086-2.607 2.505.234 4.966-.523 6.848-2.017-1.956-.109-3.468-1.353-4.053-3.142.613.088 1.206.05 1.748-.124-2.147-.568-3.525-2.478-3.488-4.755.57.34 1.218.528 1.914.568-1.31-1.026-2.028-2.671-1.854-4.298.083.805 2.455 3.155 5.922 4.909 10.021 5.378-.057-.456-.058-.871.01-2.492 2.061-4.498 4.545-4.469 1.347.016 2.548.582 3.398 1.487.97-.193 1.93-.574 2.822-1.08-.344 1.058-1.044 1.848-1.976 2.378z" fill="#1DA1F2" />
                    </svg>
                  )
                },
                {
                  id: 'facebook',
                  href: '#',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2" />
                    </svg>
                  )
                },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.id === 'instagram' ? '_blank' : '_self'}
                  rel={social.id === 'instagram' ? 'noopener noreferrer' : ''}
                  className="hover:opacity-80 transition-opacity bg-white p-2 rounded-full shadow-sm border border-gray-100"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <div className="mb-6">
              <h4 className="font-bold text-lg text-[#102028] mb-2">Quick Links</h4>
              <div className="w-12 h-1 bg-gradient-to-r from-[#1fb57a] to-[#16a5b2] rounded-full"></div>
            </div>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Case Studies', path: '/case-studies' },
                { name: 'Pricing', path: '/pricing' },
              ].map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link
                    to={link.path}
                    className="text-gray-600 hover:text-[#1fb57a] transition-colors inline-flex items-center group"
                  >
                    <ArrowUp className="w-3 h-3 mr-2 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity text-[#1fb57a]" />
                    <span className="group-hover:font-medium transition-all">{link.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <div className="mb-6">
              <h4 className="font-bold text-lg text-[#102028] mb-2">Services</h4>
              <div className="w-12 h-1 bg-gradient-to-r from-[#1fb57a] to-[#16a5b2] rounded-full"></div>
            </div>
            <ul className="space-y-3">
              {[
                'AI Automation',
                'Retrofit Lead Gen',
                'Paid Media',
                'SEO & Content',
              ].map((service, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="text-gray-600 flex items-center group cursor-default"
                >
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2 group-hover:bg-[#1fb57a] group-hover:scale-125 transition-all"></div>
                  <span className="group-hover:text-[#102028] transition-colors">{service}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <div className="mb-6">
              <h4 className="font-bold text-lg text-[#102028] mb-2">Contact Us</h4>
              <div className="w-12 h-1 bg-gradient-to-r from-[#1fb57a] to-[#16a5b2] rounded-full"></div>
            </div>
            <ul className="space-y-4">
              {[
                { icon: <Mail size={18} />, text: 'Info@adsyncro.co.uk', href: 'mailto:Info@adsyncro.co.uk' },
                { icon: <Phone size={18} />, text: '+44 7523 812314', href: 'tel:+447523812314' },
                { icon: <MapPin size={18} />, text: 'London, UK', href: null },
              ].map((contact, index) => (
                <motion.li
                  key={index}
                  className="flex items-start bg-white/50 p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-gray-100"
                  whileHover={{ x: 2, scale: 1.02 }}
                >
                  <motion.span
                    className="mr-3 mt-0.5 text-[#1fb57a] bg-[#1fb57a]/10 p-2 rounded-full"
                    whileHover={{ rotate: 15 }}
                  >
                    {contact.icon}
                  </motion.span>
                  <div>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="text-gray-600 hover:text-[#1fb57a] transition-colors font-medium block"
                      >
                        {contact.text}
                      </a>
                    ) : (
                      <span className="text-gray-600 font-medium">{contact.text}</span>
                    )}
                    {contact.href && <p className="text-xs text-gray-400 mt-1">Click to connect</p>}
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          className="border-t border-gray-200 mt-16 pt-8 bg-white/50 backdrop-blur-sm rounded-xl px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              &copy; {new Date().getFullYear()} AdSyncro. All rights reserved.
            </motion.p>
            <div className="mt-4 md:mt-0 flex gap-6">
              {[
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Terms of Service', path: '/terms' },
                { name: 'Cookie Policy', path: '/cookies' },
              ].map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="hover:text-[#1fb57a] transition-colors hover:underline decoration-[#1fb57a]/30 underline-offset-4"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-white border border-gray-100 text-[#1fb57a] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl z-40 group"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
      </motion.button>
    </footer>
  );
}
