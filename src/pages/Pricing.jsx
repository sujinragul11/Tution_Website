import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaTimes, FaQuestionCircle } from 'react-icons/fa';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = {
    monthly: [
      {
        name: "Basic",
        price: "₹1,999",
        period: "per month",
        description: "Perfect for single subject support",
        features: [
          "8 Sessions/Month",
          "1 Subject",
          "Homework Help",
          "Email Support",
          "Weekly Tests",
          "Progress Reports"
        ],
        notIncluded: ["Doubt Sessions", "Parent Meetings", "Exam Preparation"]
      },
      {
        name: "Standard",
        price: "₹3,499",
        period: "per month",
        popular: true,
        description: "Best value for comprehensive learning",
        features: [
          "16 Sessions/Month",
          "2 Subjects",
          "24/7 Doubt Support",
          "Monthly Progress Report",
          "Custom Study Plan",
          "Parent Meetings",
          "Exam Preparation"
        ],
        notIncluded: ["Unlimited Sessions", "All Subjects"]
      },
      {
        name: "Premium",
        price: "₹4,999",
        period: "per month",
        description: "Complete learning solution",
        features: [
          "Unlimited Sessions",
          "All Subjects",
          "Priority Support",
          "Weekly Parent Meetings",
          "Exam Preparation",
          "Career Counseling",
          "Customized Materials"
        ],
        notIncluded: []
      }
    ],
    quarterly: [
      {
        name: "Basic",
        price: "₹5,397",
        period: "per 3 months",
        description: "Save 10% with quarterly billing",
        features: [
          "24 Sessions",
          "1 Subject",
          "Homework Help",
          "Email Support",
          "Weekly Tests",
          "Progress Reports"
        ],
        notIncluded: ["Doubt Sessions", "Parent Meetings"]
      },
      {
        name: "Standard",
        price: "₹9,447",
        period: "per 3 months",
        popular: true,
        description: "Save 10% with quarterly billing",
        features: [
          "48 Sessions",
          "2 Subjects",
          "24/7 Doubt Support",
          "Monthly Progress Report",
          "Custom Study Plan",
          "Parent Meetings"
        ],
        notIncluded: ["Unlimited Sessions"]
      },
      {
        name: "Premium",
        price: "₹13,497",
        period: "per 3 months",
        description: "Save 10% with quarterly billing",
        features: [
          "Unlimited Sessions",
          "All Subjects",
          "Priority Support",
          "Weekly Parent Meetings",
          "Exam Preparation"
        ],
        notIncluded: []
      }
    ]
  };

  const currentPlans = plans[billingCycle];

  const faqs = [
    {
      question: "Can I switch plans later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. The changes will be effective from the next billing cycle."
    },
    {
      question: "Do you offer discounts for siblings?",
      answer: "Yes, we offer a 15% discount for the second child and 20% discount for the third child from the same family."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept credit/debit cards, net banking, UPI, and EMI options. All payments are secure and encrypted."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes, we offer a free demo class. You can book a free session to experience our teaching methodology before enrolling."
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan that fits your learning needs. All plans include our quality guarantee.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1 rounded-lg inline-flex">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-3 rounded-md font-semibold ${billingCycle === 'monthly' ? 'bg-primary text-white' : 'text-gray-600'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`px-6 py-3 rounded-md font-semibold ${billingCycle === 'quarterly' ? 'bg-primary text-white' : 'text-gray-600'}`}
            >
              Quarterly (Save 10%)
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {currentPlans.map((plan, index) => (
            <div key={index} className={`bg-white rounded-xl shadow-lg p-8 relative ${plan.popular ? 'border-2 border-primary transform scale-105' : ''}`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-center mb-4">{plan.name}</h3>
              <div className="text-center mb-4">
                <span className="text-4xl font-bold text-dark">{plan.price}</span>
                <span className="text-gray-600">/{plan.period}</span>
              </div>
              <p className="text-center text-gray-600 mb-8">{plan.description}</p>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <FaCheck className="text-green-500 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-400">
                    <FaTimes className="text-red-400 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                to="/contact" 
                className={`block w-full text-center py-3 rounded-lg font-semibold transition ${
                  plan.popular 
                    ? 'bg-primary text-white hover:bg-indigo-700' 
                    : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Plan Comparison</h2>

          {/* Desktop Table */}
          <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-6 text-left">Feature</th>
                  <th className="p-6 text-center">Basic</th>
                  <th className="p-6 text-center">Standard</th>
                  <th className="p-6 text-center">Premium</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-6 font-semibold">Sessions per Month</td>
                  <td className="p-6 text-center">8</td>
                  <td className="p-6 text-center">16</td>
                  <td className="p-6 text-center">Unlimited</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="p-6 font-semibold">Subjects</td>
                  <td className="p-6 text-center">1</td>
                  <td className="p-6 text-center">2</td>
                  <td className="p-6 text-center">All</td>
                </tr>
                <tr className="border-t">
                  <td className="p-6 font-semibold">Doubt Support</td>
                  <td className="p-6 text-center">Email Only</td>
                  <td className="p-6 text-center">24/7 Support</td>
                  <td className="p-6 text-center">Priority 24/7</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="p-6 font-semibold">Progress Reports</td>
                  <td className="p-6 text-center">Weekly</td>
                  <td className="p-6 text-center">Monthly</td>
                  <td className="p-6 text-center">Weekly + Monthly</td>
                </tr>
                <tr className="border-t">
                  <td className="p-6 font-semibold">Parent Meetings</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center">Monthly</td>
                  <td className="p-6 text-center">Weekly</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-center mb-6 text-blue-600">Basic Plan</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Sessions per Month</span>
                  <span className="text-blue-600 font-bold">8</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Subjects</span>
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Doubt Support</span>
                  <span className="text-blue-600 font-bold">Email Only</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Progress Reports</span>
                  <span className="text-blue-600 font-bold">Weekly</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-semibold">Parent Meetings</span>
                  <span className="text-blue-600 font-bold">-</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-center mb-6 text-green-600">Standard Plan</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Sessions per Month</span>
                  <span className="text-green-600 font-bold">16</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Subjects</span>
                  <span className="text-green-600 font-bold">2</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Doubt Support</span>
                  <span className="text-green-600 font-bold">24/7 Support</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Progress Reports</span>
                  <span className="text-green-600 font-bold">Monthly</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-semibold">Parent Meetings</span>
                  <span className="text-green-600 font-bold">Monthly</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-center mb-6 text-purple-600">Premium Plan</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Sessions per Month</span>
                  <span className="text-purple-600 font-bold">Unlimited</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Subjects</span>
                  <span className="text-purple-600 font-bold">All</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Doubt Support</span>
                  <span className="text-purple-600 font-bold">Priority 24/7</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-semibold">Progress Reports</span>
                  <span className="text-purple-600 font-bold">Weekly + Monthly</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-semibold">Parent Meetings</span>
                  <span className="text-purple-600 font-bold">Weekly</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-start">
                  <FaQuestionCircle className="text-primary mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary to-indigo-600 text-white p-12 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">Still Have Questions?</h2>
            <p className="text-xl mb-8 opacity-90">
              Contact our team for personalized guidance on choosing the right plan for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-white text-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition"
              >
                Contact Us
              </Link>
              <Link 
                to="/contact" 
                className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition"
              >
                Book Free Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
