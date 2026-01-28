import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaChartLine, FaUsers, FaAward, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
                Excellence in <span className="text-primary">Education</span> Through Personal Tutoring
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                One-on-one tutoring sessions with expert educators. Boost your grades, build confidence, and achieve academic success with our personalized approach. Join 5000+ successful students.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact" 
                  className="bg-primary text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg flex items-center justify-center gap-2"
                >
                  Start Free Trial <FaArrowRight />
                </Link>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-lg hover-scale">
                <FaChartLine className="text-3xl text-primary mb-4" />
                <h3 className="font-bold text-lg mb-2">95% Success Rate</h3>
                <p className="text-gray-600">Students improve grades</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover-scale mt-8">
                <FaUsers className="text-3xl text-secondary mb-4" />
                <h3 className="font-bold text-lg mb-2">50+ Expert Tutors</h3>
                <p className="text-gray-600">Qualified professionals</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover-scale">
                <FaAward className="text-3xl text-yellow-500 mb-4" />
                <h3 className="font-bold text-lg mb-2">Award Winning</h3>
                <p className="text-gray-600">Best tuition service 2024</p>
              </div>
              <div className="bg-primary text-white p-6 rounded-xl shadow-lg hover-scale mt-8">
                <h3 className="font-bold text-2xl mb-2">24/7</h3>
                <p className="opacity-90">Online Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark mb-4">Why Choose EduMentor?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive learning solutions tailored to individual needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gray-50 rounded-xl hover-scale">
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">1:1</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Personalized Attention</h3>
              <p className="text-gray-600">Customized learning plans based on individual strengths and weaknesses.</p>
            </div>
            
            <div className="text-center p-8 bg-gray-50 rounded-xl hover-scale">
              <div className="w-16 h-16 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-secondary">✓</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Expert Tutors</h3>
              <p className="text-gray-600">All tutors are highly qualified with minimum 5 years of teaching experience.</p>
            </div>
            
            <div className="text-center p-8 bg-gray-50 rounded-xl hover-scale">
              <div className="w-16 h-16 bg-purple-500 bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-purple-500">📈</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Progress Tracking</h3>
              <p className="text-gray-600">Regular assessments and detailed progress reports for parents.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Learning Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of successful students who have achieved their academic goals with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-white text-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition"
            >
              Book Free Demo Class
            </Link>
            <Link 
              to="/pricing" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
