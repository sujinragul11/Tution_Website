import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCalculator, FaFlask, FaLanguage, FaCode, FaBook, FaAtom, 
  FaHistory, FaMusic, FaPaintBrush, FaGlobeAsia, FaDna, FaBrain 
} from 'react-icons/fa';

const Subjects = () => {
  const subjects = [
    {
      icon: <FaCalculator />,
      name: "Mathematics",
      description: "From basic arithmetic to advanced calculus. Includes algebra, geometry, trigonometry, and statistics.",
      levels: ["Class 1-5", "Class 6-8", "Class 9-10", "Class 11-12"],
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FaFlask />,
      name: "Science",
      description: "Comprehensive coverage of physics, chemistry, and biology with practical applications.",
      levels: ["Class 6-8", "Class 9-10", "Class 11-12"],
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <FaLanguage />,
      name: "English",
      description: "Grammar, composition, literature, and communication skills development.",
      levels: ["All Classes", "Spoken English", "Creative Writing"],
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <FaCode />,
      name: "Computer Science",
      description: "Programming, web development, data structures, and computer fundamentals.",
      levels: ["Basics", "Python/Java", "Web Development", "Database"],
      color: "bg-red-100 text-red-600"
    },
    {
      icon: <FaBook />,
      name: "Social Studies",
      description: "History, geography, civics, and economics with interactive learning methods.",
      levels: ["Class 6-8", "Class 9-10", "Class 11-12"],
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: <FaAtom />,
      name: "Physics",
      description: "Conceptual understanding of mechanics, thermodynamics, optics, and modern physics.",
      levels: ["Class 9-10", "Class 11-12", "Competitive Exams"],
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      icon: <FaHistory />,
      name: "History",
      description: "Ancient, medieval, and modern history with focus on analytical skills.",
      levels: ["Class 6-8", "Class 9-10", "Class 11-12"],
      color: "bg-pink-100 text-pink-600"
    },
    {
      icon: <FaGlobeAsia />,
      name: "Geography",
      description: "Physical and human geography with map reading and environmental studies.",
      levels: ["Class 6-8", "Class 9-10", "Class 11-12"],
      color: "bg-teal-100 text-teal-600"
    },
    {
      icon: <FaDna />,
      name: "Biology",
      description: "Botany, zoology, genetics, and human physiology with diagrams and experiments.",
      levels: ["Class 9-10", "Class 11-12", "Medical Entrance"],
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      icon: <FaBrain />,
      name: "Psychology",
      description: "Introduction to psychology, human behavior, and cognitive processes.",
      levels: ["Class 11-12", "College Level"],
      color: "bg-rose-100 text-rose-600"
    },
    {
      icon: <FaMusic />,
      name: "Music",
      description: "Vocal and instrumental music training with theory and practical sessions.",
      levels: ["Beginner", "Intermediate", "Advanced"],
      color: "bg-amber-100 text-amber-600"
    },
    {
      icon: <FaPaintBrush />,
      name: "Art & Drawing",
      description: "Sketching, painting, and art theory for creative development.",
      levels: ["Beginner", "Intermediate", "Advanced"],
      color: "bg-violet-100 text-violet-600"
    },
  ];

  const competitiveExams = [
    { name: "IIT-JEE", description: "Engineering entrance preparation" },
    { name: "NEET", description: "Medical entrance coaching" },
    { name: "UPSC", description: "Civil services foundation" },
    { name: "SAT/ACT", description: "International test preparation" },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">Subjects We Teach</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive coverage of all subjects from primary to higher secondary levels. Expert guidance for academic excellence.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for subjects, topics, or classes..."
                className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="absolute right-3 top-3 bg-primary text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {subjects.map((subject, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover-scale border border-gray-100">
              <div className={`${subject.color} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                <div className="text-2xl">{subject.icon}</div>
              </div>
              <h3 className="text-2xl font-bold mb-4">{subject.name}</h3>
              <p className="text-gray-600 mb-6">{subject.description}</p>
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Available Levels:</h4>
                <div className="flex flex-wrap gap-2">
                  {subject.levels.map((level, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                      {level}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <Link 
                  to={`/teachers?subject=${subject.name.toLowerCase()}`}
                  className="text-primary font-semibold hover:text-indigo-700"
                >
                  Find Tutors →
                </Link>
                <Link 
                  to="/contact"
                  className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Competitive Exams */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Competitive Exam Preparation</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {competitiveExams.map((exam, index) => (
              <div key={index} className="bg-gradient-to-br from-primary to-indigo-600 text-white p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-2">{exam.name}</h3>
                <p className="opacity-90">{exam.description}</p>
                <Link 
                  to="/contact" 
                  className="inline-block mt-4 text-primary bg-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100"
                >
                  Know More
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Grade Levels */}
        <div className="bg-gray-50 p-8 rounded-2xl mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Grade Levels We Cover</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-primary mb-2">1-5</div>
              <h3 className="text-xl font-bold mb-2">Primary</h3>
              <p className="text-gray-600">Foundation building and concept clarity</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-primary mb-2">6-8</div>
              <h3 className="text-xl font-bold mb-2">Middle School</h3>
              <p className="text-gray-600">Concept development and skill enhancement</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-primary mb-2">9-10</div>
              <h3 className="text-xl font-bold mb-2">Secondary</h3>
              <p className="text-gray-600">Board exam preparation and career guidance</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="text-4xl font-bold text-primary mb-2">11-12</div>
              <h3 className="text-xl font-bold mb-2">Senior Secondary</h3>
              <p className="text-gray-600">Stream specialization and competitive exam prep</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-6">Can't Find Your Subject?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We offer custom subject combinations and specialized courses. Contact us to discuss your specific requirements.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition"
          >
            Request Custom Course
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Subjects;
