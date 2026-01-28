import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaUsers, FaTrophy, FaHandshake, FaLightbulb, FaHeart } from 'react-icons/fa';

const About = () => {
  const milestones = [
    { year: "2010", title: "Founded", description: "Started with 5 tutors and 20 students" },
    { year: "2015", title: "Expansion", description: "Opened 3 new centers across Delhi" },
    { year: "2018", title: "Online Platform", description: "Launched digital learning platform" },
    { year: "2023", title: "5000+ Students", description: "Milestone of 5000 successful students" },
  ];

  const values = [
    { icon: <FaCheck />, title: "Excellence", description: "Commitment to highest standards" },
    { icon: <FaUsers />, title: "Collaboration", description: "Working together for success" },
    { icon: <FaTrophy />, title: "Achievement", description: "Celebrating every success" },
    { icon: <FaHandshake />, title: "Integrity", description: "Honest and ethical practices" },
    { icon: <FaLightbulb />, title: "Innovation", description: "Creative teaching methods" },
    { icon: <FaHeart />, title: "Care", description: "Genuine concern for students" },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">About EduMentor</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering students through personalized education since 2010. We believe every student deserves quality education tailored to their unique learning style.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-primary to-indigo-600 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg opacity-90">
              To provide exceptional, personalized tutoring that not only improves academic performance but also builds confidence and instills a lifelong love for learning in every student.
            </p>
          </div>
          <div className="bg-gradient-to-br from-secondary to-emerald-600 text-white p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-lg opacity-90">
              To become the most trusted educational partner for families, creating a community of lifelong learners who achieve their full potential and contribute positively to society.
            </p>
          </div>
        </div>

        {/* Our Story */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {milestone.year}
                </div>
                <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                <p className="text-gray-600">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center hover-scale">
                <div className="text-primary text-3xl mb-4 flex justify-center">{value.icon}</div>
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Info */}
        <div className="bg-gray-50 p-8 rounded-2xl mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Meet Our Team</h2>
              <p className="text-gray-600 mb-6">
                Our team consists of 50+ highly qualified educators with an average teaching experience of 8+ years. Each tutor undergoes rigorous training and background verification.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span>All tutors are post-graduates in their subjects</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span>Regular training and development programs</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                  <span>Student-centric teaching approach</span>
                </div>
              </div>
              <Link 
                to="/teachers" 
                className="inline-block mt-6 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Meet Our Tutors
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-gray-600">Expert Tutors</div>
              </div>
              <div className="bg-white p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-primary mb-2">8+</div>
                <div className="text-gray-600">Avg. Experience</div>
              </div>
              <div className="bg-white p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-primary mb-2">5000+</div>
                <div className="text-gray-600">Students Taught</div>
              </div>
              <div className="bg-white p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-6">Ready to Start Your Learning Journey?</h2>
          <Link 
            to="/contact" 
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition"
          >
            Get Started Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
