import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaFacebook, href: 'https://www.facebook.com/share/1AwRCwxgMT/', label: 'Facebook' },
    { icon: FaYoutube, href: 'http://www.youtube.com/@Roriri_soft', label: 'Youtube' },
    { icon: FaInstagram, href: 'https://www.instagram.com/roriri_it_park/', label: 'Instagram' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/company/roriri-software-solutions-pvt-ltd/', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <img src="/Logo.png" alt="Footer Logo" className="h-10 w-auto mb-4" />
            <p className="text-gray-400 mb-6">
              Transforming education through personalized tutoring and innovative teaching methods since 2010.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} className="bg-gray-800 p-2 rounded-lg hover:bg-primary transition" aria-label={link.label}>
                  <link.icon />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <FaPhone className="text-primary mr-3" />
                <span className="text-gray-400">(+91) 7338941579</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-primary mr-3" />
                <span className="text-gray-400">admin@roririsoft.com</span>
              </li>
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-primary mr-3 mt-1" />
                <span className="text-gray-400">
                  RORIRI IT PARK,<br />
                  NALLANATHAPURAM,KALAKAD,<br />
                  Tamil Nadu - 627501
                </span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Subscribe for updates on new courses and educational tips.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-l-lg w-full text-dark"
              />
              <button className="bg-primary px-4 py-2 rounded-r-lg hover:bg-indigo-700 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>© {currentYear} EduMentor Tuition Services. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ for better education</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
