import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaGraduationCap, FaBook, FaClock, FaFilter, FaTimes } from 'react-icons/fa';

const Teachers = () => {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const subjects = ['All', 'Mathematics', 'Science', 'English', 'Physics', 'Chemistry', 'Biology', 'Computer Science'];
  const levels = ['All', 'Primary', 'Middle School', 'Secondary', 'Senior Secondary'];

  const teachers = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      subject: "Mathematics",
      experience: "12 years",
      rating: 4.9,
      students: 1200,
      education: "PhD in Mathematics, IIT Delhi",
      image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=400&h=400&fit=crop",
      levels: ["Middle School", "Secondary", "Senior Secondary"],
      availability: "Mon-Sat, 9 AM - 8 PM"
    },
    {
      id: 2,
      name: "Prof. Michael Chen",
      subject: "Physics",
      experience: "15 years",
      rating: 4.8,
      students: 1500,
      education: "MSc Physics, University of Cambridge",
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop",
      levels: ["Secondary", "Senior Secondary"],
      availability: "Tue-Sun, 10 AM - 7 PM"
    },
    {
      id: 3,
      name: "Ms. Emma Wilson",
      subject: "English Literature",
      experience: "8 years",
      rating: 4.9,
      students: 900,
      education: "MA English, University of Oxford",
      image: "https://images.unsplash.com/photo-1544717305-99670f9c28f4?w=400&h=400&fit=crop",
      levels: ["All Levels"],
      availability: "Mon-Fri, 8 AM - 6 PM"
    },
    {
      id: 4,
      name: "Dr. Robert Kim",
      subject: "Chemistry",
      experience: "10 years",
      rating: 4.7,
      students: 1100,
      education: "PhD in Chemistry, Stanford University",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      levels: ["Secondary", "Senior Secondary"],
      availability: "Mon-Sat, 11 AM - 9 PM"
    },
    {
      id: 5,
      name: "Ms. Priya Sharma",
      subject: "Biology",
      experience: "9 years",
      rating: 4.8,
      students: 950,
      education: "MSc Biotechnology, AIIMS",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      levels: ["Secondary", "Senior Secondary"],
      availability: "Wed-Sun, 9 AM - 7 PM"
    },
    {
      id: 6,
      name: "Mr. David Lee",
      subject: "Computer Science",
      experience: "7 years",
      rating: 4.6,
      students: 800,
      education: "MTech Computer Science, IIT Bombay",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      levels: ["All Levels"],
      availability: "Mon-Fri, 10 AM - 8 PM"
    },
    {
      id: 7,
      name: "Mrs. Anjali Patel",
      subject: "Mathematics",
      experience: "11 years",
      rating: 4.9,
      students: 1300,
      education: "MSc Mathematics, Delhi University",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
      levels: ["Primary", "Middle School"],
      availability: "Mon-Sat, 8 AM - 6 PM"
    },
    {
      id: 8,
      name: "Mr. Rajesh Kumar",
      subject: "Science",
      experience: "13 years",
      rating: 4.7,
      students: 1400,
      education: "MSc Physics, BHU",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      levels: ["Middle School", "Secondary"],
      availability: "Tue-Sun, 9 AM - 7 PM"
    },
  ];

  const filteredTeachers = teachers.filter(teacher => {
    const subjectMatch = selectedSubject === 'All' || teacher.subject === selectedSubject;
    const levelMatch = selectedLevel === 'All' || teacher.levels.includes(selectedLevel);
    return subjectMatch && levelMatch;
  });

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">Meet Our Expert Tutors</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Highly qualified educators with proven track records in transforming student performance.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2">
              <FaFilter className="text-primary" />
              <span className="font-semibold">Filter by:</span>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              
              {(selectedSubject !== 'All' || selectedLevel !== 'All') && (
                <button
                  onClick={() => {
                    setSelectedSubject('All');
                    setSelectedLevel('All');
                  }}
                  className="flex items-center gap-2 mt-6 text-primary hover:text-indigo-700"
                >
                  <FaTimes /> Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Teachers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {filteredTeachers.map((teacher) => (
            <div key={teacher.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover-scale border border-gray-100">
              <div className="relative">
                <img 
                  src={teacher.image} 
                  alt={teacher.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {teacher.subject}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2">{teacher.name}</h3>
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(teacher.rating) ? "fill-current" : "text-gray-300"} />
                    ))}
                  </div>
                  <span className="ml-2 font-semibold">{teacher.rating}</span>
                  <span className="ml-2 text-gray-500">({teacher.students})</span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-600">
                    <FaGraduationCap className="mr-3" />
                    <span>{teacher.education}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaBook className="mr-3" />
                    <span>{teacher.experience} experience</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaClock className="mr-3" />
                    <span>{teacher.availability}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-2">Teaches:</h4>
                  <div className="flex flex-wrap gap-2">
                    {teacher.levels.map((level, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                        {level}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Link 
                    to={`/contact?teacher=${teacher.id}`}
                    className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition text-center"
                  >
                    Book Now
                  </Link>
                  <Link 
                    to={`/teachers/${teacher.id}`}
                    className="flex-1 border border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition text-center"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-primary to-indigo-600 text-white p-12 rounded-2xl mb-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg">Expert Tutors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8+</div>
              <div className="text-lg">Avg. Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-lg">Students Taught</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-lg">Success Rate</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-6">Want to Join Our Team?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always looking for passionate educators to join our team. If you have teaching experience and love helping students succeed, we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-primary text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition"
            >
              Apply as Tutor
            </Link>
            <Link 
              to="/contact" 
              className="border-2 border-primary text-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary hover:text-white transition"
            >
              Contact HR
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teachers;
