import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is a VPN and why do I need one?',
      answer: 'A VPN (Virtual Private Network) creates a secure, encrypted connection between your device and the internet. It protects your data from hackers, masks your IP address, and allows you to browse anonymously. You need one to protect your privacy, secure your data on public WiFi, and access geo-restricted content.'
    },
    {
      question: 'Is Diamond VPN really secure?',
      answer: 'Yes! Diamond VPN uses military-grade AES-256 encryption, the same standard used by governments and military organizations. We also maintain a strict zero-logs policy, meaning we never track, collect, or store your browsing activity.'
    },
    {
      question: 'How many devices can I connect?',
      answer: 'It depends on your plan: Free (1 device), Basic (5 devices), Premium (10 devices). You can install Diamond VPN on unlimited devices but can only connect the number allowed by your plan simultaneously.'
    },
    {
      question: 'Will Diamond VPN slow down my internet?',
      answer: 'Diamond VPN is optimized for speed with high-performance servers worldwide. While any VPN may cause a slight speed reduction due to encryption, our premium infrastructure minimizes this impact. Most users experience no noticeable difference in their browsing experience.'
    },
    {
      question: 'Can I use Diamond VPN for streaming?',
      answer: 'Yes! Our Premium plan includes streaming optimization for popular platforms. We have dedicated servers optimized for streaming that provide fast, reliable access to your favorite content from anywhere in the world.'
    },
    {
      question: 'What if Diamond VPN doesn\'t work for me?',
      answer: 'We offer a 30-day money-back guarantee on all paid plans. If you\'re not completely satisfied, contact our support team within 30 days of purchase for a full refund, no questions asked.'
    },
    {
      question: 'Do you keep logs of my activity?',
      answer: 'No, absolutely not. Diamond VPN operates under a strict zero-logs policy. We don\'t track, collect, store, or share any of your browsing activity, connection logs, or personal data. Your privacy is our top priority.'
    },
    {
      question: 'How do I get started?',
      answer: 'Getting started is easy! Create a free account, choose your plan, download the app for your device, and connect with one click. Our free plan lets you try Diamond VPN risk-free before upgrading.'
    }
  ];

  return (
    <section id="faq" className="py-20 lg:py-32 bg-white/50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything you need to know about Diamond VPN and online privacy.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-gray-500 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Still have questions?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
          >
            Contact Our Support Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;