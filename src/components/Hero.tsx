import React from 'react';
import { Shield, Zap, Eye, ArrowRight } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-teal-600/10 dark:from-blue-600/20 dark:via-purple-600/20 dark:to-teal-600/20" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8 inline-flex items-center space-x-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-full px-6 py-3 border border-gray-200/20 dark:border-gray-700/20">
            <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Trusted by 10M+ users worldwide
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
              Diamond VPN
            </span>
            <br />
            <span className="text-gray-900 dark:text-white">
              Your Digital Shield
            </span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience blazing-fast, military-grade security with anonymous browsing. 
            Protect your digital life with the world's most trusted VPN service.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={onGetStarted}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 hover:shadow-2xl flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="text-sm text-gray-500 dark:text-gray-400">
              No credit card required • 30-day money-back guarantee
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-200/20 dark:border-gray-700/20 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all">
              <Zap className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Lightning Fast</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                Ultra-high-speed servers in 50+ countries
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-200/20 dark:border-gray-700/20 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all">
              <Shield className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Military Security</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                AES-256 encryption & zero-logs policy
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-200/20 dark:border-gray-700/20 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all">
              <Eye className="w-12 h-12 text-purple-500 mb-4" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">True Anonymity</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                Complete privacy with IP masking
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;