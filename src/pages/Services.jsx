import React from 'react';
import { Link } from 'react-router-dom';
import { FaLaptop, FaChalkboardTeacher, FaBookOpen, FaClock, FaUserGraduate, FaCertificate, FaHeadphones, FaChartLine } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaChalkboardTeacher />,
      title: "One-on-One Tutoring",
      description: "Personalized 1:1 sessions with expert tutors focusing on individual learning needs.",
      features: ["Customized lesson plans", "Flexible scheduling", "Individual attention"],
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FaLaptop />,
      title: "Online Classes",
      description: "Live interactive online classes with digital whiteboard and recording facility.",
      features: ["Live interactive sessions", "Class recordings", "Digital resources"],
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <FaBookOpen />,
      title: "Homework Help",
      description: "Daily homework assistance and doubt clarification sessions.",
      features: ["Daily support", "Step-by-step solutions", "Concept clarification"],
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <FaClock />,
      title: "Test Preparation",
      description: "Comprehensive preparation for school exams, board exams, and competitive tests.",
      features: ["Mock tests", "Previous year papers", "Test strategies"],
      color: "bg-red-100 text-red-600"
    },
    {
      icon: <FaUserGraduate />,
      title: "Special Needs Education",
      description: "Customized programs for students with learning difficulties or special needs.",
      features: ["Individualized programs", "Specialized tutors", "Progress monitoring"],
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: <FaCertificate />,
      title: "Skill Development",
      description: "Courses focusing on critical thinking, problem-solving, and communication skills.",
      features: ["Soft skills training", "Critical thinking", "Presentation skills"],
      color: "bg-indigo-100 text-indigo-600"
    },
  ];

  const additionalServices = [
    {
      icon: <FaHeadphones />,
      title: "24/7 Doubt Support",
      description: "Round-the-clock support for resolving academic doubts via chat or call."
    },
    {
      icon: <FaChartLine />,
      title: "Progress Tracking",
      description: "Detailed progress reports and parent-teacher meetings every month."
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive educational services designed to meet every student's unique learning requirements. From personalized tutoring to specialized programs.
          </p>
        </div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover-scale border border-gray-100">
              <div className="p-8">
                <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                  <div className="text-2xl">{service.icon}</div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact" 
                  className="inline-block w-full text-center bg-primary text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Additional Support Services</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-gradient-to-r from-primary to-indigo-600 text-white p-8 rounded-2xl">
                <div className="text-4xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-lg opacity-90">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="bg-gray-50 p-8 rounded-2xl mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Free Assessment</h3>
              <p className="text-gray-600">Initial evaluation to understand learning needs</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Custom Plan</h3>
              <p className="text-gray-600">Personalized learning plan creation</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Start Learning</h3>
              <p className="text-gray-600">Begin sessions with assigned tutor</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-2">Track Progress</h3>
              <p className="text-gray-600">Regular assessments and feedback</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary to-indigo-600 text-white p-12 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">Start Your Learning Journey Today</h2>
            <p className="text-xl mb-8 opacity-90">
              Book a free demo class and experience our teaching methodology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-white text-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition"
              >
                Book Free Demo
              </Link>
              <Link 
                to="/pricing" 
                className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
