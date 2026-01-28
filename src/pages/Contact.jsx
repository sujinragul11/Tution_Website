import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaClock, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    studentClass: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construct WhatsApp message
    const whatsappMessage = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nClass: ${formData.studentClass}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/917338941579?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // Simulate success and reset form
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        studentClass: '',
        subject: '',
        message: ''
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: "Phone Number",
      details: ["(+91) 7338941579"],
      action: "tel:+917338941579"
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      details: ["(+91) 7338941579"],
      action: "https://wa.me/917338941579"
    },
    {
      icon: <FaEnvelope />,
      title: "Email Address",
      details: ["admin@roririsoft.com"],
      action: "mailto:admin@roririsoft.com"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Our Location",
      details: ["RORIRI IT PARK", "NALLANATHAPURAM", "KALAKAD"],
      action: "https://maps.google.com"
    }
  ];

  const workingHours = [
    { day: "Monday - Friday", time: "9:00 AM - 8:00 PM" },
    { day: "Saturday", time: "10:00 AM - 6:00 PM" },
    { day: "Sunday", time: "10:00 AM - 2:00 PM" },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? We're here to help. Contact us for enrollment, queries, or to book a free demo class.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

              {submitSuccess && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                  Thank you! Your message has been sent. We'll contact you within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="+91 9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Student Class/Grade</label>
                    <select
                      name="studentClass"
                      value={formData.studentClass}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">Select Class</option>
                      <option value="1-5">Class 1-5</option>
                      <option value="6-8">Class 6-8</option>
                      <option value="9-10">Class 9-10</option>
                      <option value="11-12">Class 11-12</option>
                      <option value="college">College Level</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Subject of Interest</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="mathematics">Mathematics</option>
                    <option value="science">Science</option>
                    <option value="english">English</option>
                    <option value="physics">Physics</option>
                    <option value="chemistry">Chemistry</option>
                    <option value="biology">Biology</option>
                    <option value="computer">Computer Science</option>
                    <option value="multiple">Multiple Subjects</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Tell us about your requirements, preferred timings, or any specific concerns..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2 ${
                    isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <FaPaperPlane /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start mb-4">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4">
                    <div className="text-primary text-xl">{info.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600">{detail}</p>
                    ))}
                    <a
                      href={info.action}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-primary font-semibold hover:text-indigo-700"
                    >
                      {info.title === 'WhatsApp' ? 'Message us' : 'Contact'}
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Working Hours */}
            <div className="bg-gradient-to-br from-primary to-indigo-600 text-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-6">
                <FaClock className="text-2xl mr-4" />
                <h3 className="text-xl font-bold">Working Hours</h3>
              </div>
              <ul className="space-y-4">
                {workingHours.map((schedule, index) => (
                  <li key={index} className="flex justify-between items-center">
                    <span>{schedule.day}</span>
                    <span className="font-semibold">{schedule.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 opacity-90">
                For emergency support outside working hours, please call our helpline.
              </p>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/pricing" className="text-primary hover:text-indigo-700 flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    View Pricing Plans
                  </a>
                </li>
                <li>
                  <a href="/teachers" className="text-primary hover:text-indigo-700 flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    Meet Our Tutors
                  </a>
                </li>
                <li>
                  <a href="/subjects" className="text-primary hover:text-indigo-700 flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    Browse Subjects
                  </a>
                </li>
                <li>
                  <a href="/services" className="text-primary hover:text-indigo-700 flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    Our Services
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="h-64 bg-gray-300 flex items-center justify-center">
            <div className="text-center">
              <FaMapMarkerAlt className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Map Integration Here</p>
              <p className="text-sm text-gray-500 mt-2">(Google Maps can be integrated with API key)</p>
            </div>
          </div>
          <div className="p-6">
            <h3 className="font-bold text-lg mb-2">Visit Our Center</h3>
            <p className="text-gray-600">
              Our main center is located in Knowledge City, Delhi. We have parking facilities and wheelchair accessibility.
              Schedule a visit to see our facilities and meet our team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
