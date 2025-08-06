import React from 'react';
import { Shield, Zap, Globe, Lock, Smartphone, Wifi } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Military-Grade Encryption',
      description: 'AES-256 encryption protects your data from hackers and surveillance.',
      color: 'text-blue-500'
    },
    {
      icon: Zap,
      title: 'Lightning Fast Speeds',
      description: 'Optimized servers ensure no compromise on speed while staying secure.',
      color: 'text-yellow-500'
    },
    {
      icon: Globe,
      title: '50+ Server Locations',
      description: 'Access content globally with servers in major cities worldwide.',
      color: 'text-teal-500'
    },
    {
      icon: Lock,
      title: 'Zero-Logs Policy',
      description: 'We never track, collect, or store your browsing activity.',
      color: 'text-purple-500'
    },
    {
      icon: Smartphone,
      title: 'All Devices Supported',
      description: 'Works seamlessly on iOS, Android, Windows, Mac, and Linux.',
      color: 'text-green-500'
    },
    {
      icon: Wifi,
      title: 'Public WiFi Protection',
      description: 'Stay safe on unsecured networks with automatic protection.',
      color: 'text-red-500'
    }
  ];

  return (
    <section id="features" className="py-20 lg:py-32 bg-white/50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose Diamond VPN?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Advanced features designed to keep you secure, private, and connected anywhere in the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gray-50 dark:bg-gray-800 mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-8 p-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl border border-blue-200/20 dark:border-blue-700/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">10M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">50+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">99.9%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;