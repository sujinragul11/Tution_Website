import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaUser, FaArrowRight, FaTag, FaShareAlt } from 'react-icons/fa';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Effective Study Techniques for Better Learning",
      excerpt: "Discover proven study methods that can help students retain information better and improve academic performance.",
      category: "Study Tips",
      date: "Mar 15, 2024",
      author: "Dr. Sarah Johnson",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      title: "How to Choose the Right Tutor for Your Child",
      excerpt: "A comprehensive guide for parents on selecting the perfect tutor based on learning style, personality, and academic needs.",
      category: "Parenting",
      date: "Mar 10, 2024",
      author: "Emma Wilson",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      title: "The Benefits of One-on-One Tutoring vs Group Classes",
      excerpt: "Comparing different learning formats to help you decide which approach works best for your educational goals.",
      category: "Education",
      date: "Mar 5, 2024",
      author: "Prof. Michael Chen",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Time Management Strategies for Students",
      excerpt: "Practical tips and tools to help students manage their time effectively between studies, hobbies, and relaxation.",
      category: "Productivity",
      date: "Feb 28, 2024",
      author: "Dr. Robert Kim",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Dealing with Exam Stress and Anxiety",
      excerpt: "Effective techniques to manage exam-related stress and perform your best during crucial tests.",
      category: "Mental Health",
      date: "Feb 20, 2024",
      author: "Ms. Priya Sharma",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1544717305-99670f9c28f4?w=600&h=400&fit=crop"
    },
    {
      id: 6,
      title: "The Future of Online Education",
      excerpt: "Exploring how technology is transforming the education landscape and what to expect in the coming years.",
      category: "Technology",
      date: "Feb 15, 2024",
      author: "David Lee",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=600&h=400&fit=crop"
    },
  ];

  const categories = [
    "All Topics",
    "Study Tips",
    "Parenting",
    "Education",
    "Productivity",
    "Mental Health",
    "Technology"
  ];

  const popularPosts = blogPosts.slice(0, 3);

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">Educational Insights & Tips</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest educational trends, study techniques, and parenting tips from our expert educators.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2 rounded-full font-medium transition ${
                index === 0 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Blog Posts */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover-scale">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                        {post.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <FaCalendar className="mr-2" />
                        {post.date}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                    <p className="text-gray-600 mb-6">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-500">
                        <FaUser className="mr-2" />
                        <span className="text-sm">{post.author}</span>
                        <span className="mx-2">•</span>
                        <span className="text-sm">{post.readTime}</span>
                      </div>
                      
                      <Link 
                        to={`/blog/${post.id}`}
                        className="flex items-center text-primary font-semibold hover:text-indigo-700"
                      >
                        Read More <FaArrowRight className="ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <nav className="flex items-center space-x-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white">
                  1
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200">
                  2
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200">
                  3
                </button>
                <span className="px-2">...</span>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200">
                  Next
                </button>
              </nav>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Search */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Search Articles</h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search topics..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <button className="absolute right-3 top-3 text-gray-400">
                  🔍
                </button>
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-6">Popular Articles</h3>
              <div className="space-y-6">
                {popularPosts.map((post) => (
                  <div key={post.id} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div>
                      <h4 className="font-bold mb-2">{post.title}</h4>
                      <div className="flex items-center text-gray-500 text-sm">
                        <FaCalendar className="mr-2" />
                        {post.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-6">Categories</h3>
              <div className="space-y-3">
                {categories.slice(1).map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FaTag className="text-primary mr-3" />
                      <span>{category}</span>
                    </div>
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                      {index + 5}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-gradient-to-br from-primary to-indigo-600 text-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Subscribe to Newsletter</h3>
              <p className="mb-6 opacity-90">
                Get educational insights and tips delivered directly to your inbox.
              </p>
              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg text-dark"
                />
                <button className="w-full bg-white text-primary py-3 rounded-lg font-semibold hover:bg-gray-100">
                  Subscribe
                </button>
              </div>
              <p className="text-sm opacity-75 mt-4">
                No spam ever. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Have an Educational Topic to Share?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              We're always looking for guest contributors to share valuable educational insights. If you're an educator or expert, write for our blog.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Write for Us
              </Link>
              <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition flex items-center justify-center gap-2">
                <FaShareAlt /> Share This Blog
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
