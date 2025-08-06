import React from 'react';
import { Check, Crown, Star } from 'lucide-react';

interface User {
  id: string;
  email: string;
  name: string;
  plan: string;
  connected: boolean;
}

interface PricingProps {
  user: User | null;
  onGetStarted: () => void;
}

const Pricing: React.FC<PricingProps> = ({ user, onGetStarted }) => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'month',
      description: 'Perfect for trying out Diamond VPN',
      features: [
        '5 server locations',
        '1 device connection',
        '10GB monthly data',
        'Basic support',
        'No ads'
      ],
      buttonText: 'Start Free',
      popular: false,
      color: 'from-gray-600 to-gray-700'
    },
    {
      name: 'Basic',
      price: '$4.99',
      period: 'month',
      description: 'Great for personal use',
      features: [
        '25 server locations',
        '5 device connections',
        'Unlimited data',
        'Priority support',
        'Kill switch protection',
        'DNS leak protection'
      ],
      buttonText: 'Choose Basic',
      popular: true,
      color: 'from-blue-600 to-purple-600'
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: 'month',
      description: 'Best for families and teams',
      features: [
        '50+ server locations',
        '10 device connections',
        'Unlimited data',
        '24/7 priority support',
        'Advanced security features',
        'Dedicated IP option',
        'P2P support',
        'Streaming optimization'
      ],
      buttonText: 'Go Premium',
      popular: false,
      color: 'from-purple-600 to-teal-600'
    }
  ];

  return (
    <section id="pricing" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Start free and upgrade anytime. All plans include our 30-day money-back guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border-2 transition-all transform hover:scale-105 ${
                plan.popular 
                  ? 'border-blue-500 dark:border-blue-400' 
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center space-x-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    <Star className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {plan.name === 'Premium' && (
                <div className="absolute top-6 right-6">
                  <Crown className="w-6 h-6 text-yellow-500" />
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-300 ml-2">
                    /{plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onGetStarted}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 ${
                  plan.popular
                    ? `bg-gradient-to-r ${plan.color} text-white shadow-lg hover:shadow-xl`
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {user?.plan === plan.name.toLowerCase() ? 'Current Plan' : plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <span>✓ 30-day money-back guarantee</span>
            <span>✓ No setup fees</span>
            <span>✓ Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;