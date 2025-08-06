import React, { useState } from 'react';
import { Shield, Power, MapPin, Activity, Settings, X } from 'lucide-react';

interface User {
  id: string;
  email: string;
  name: string;
  plan: string;
  connected: boolean;
}

interface MobileWidgetProps {
  user: User;
}

const MobileWidget: React.FC<MobileWidgetProps> = ({ user }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isConnected, setIsConnected] = useState(user.connected);
  const [selectedServer, setSelectedServer] = useState('New York, USA');

  const servers = [
    'New York, USA',
    'London, UK',
    'Tokyo, Japan',
    'Sydney, Australia',
    'Frankfurt, Germany',
    'Toronto, Canada'
  ];

  const toggleConnection = () => {
    setIsConnected(!isConnected);
  };

  if (!isExpanded) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsExpanded(true)}
          className={`p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 ${
            isConnected
              ? 'bg-gradient-to-r from-green-500 to-teal-500'
              : 'bg-gradient-to-r from-gray-600 to-gray-700'
          }`}
        >
          <Shield className="w-6 h-6 text-white" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden backdrop-blur-md bg-white/95 dark:bg-gray-900/95">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <span className="font-bold text-gray-900 dark:text-white">Diamond VPN</span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          <div className="text-center mb-6">
            <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${
              isConnected
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}>
              <Activity className="w-4 h-4" />
              <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
            </div>
          </div>

          <div className="flex justify-center mb-6">
            <button
              onClick={toggleConnection}
              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all transform hover:scale-105 ${
                isConnected
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'
                  : 'bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700'
              } shadow-xl`}
            >
              <Power className="w-8 h-8 text-white" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">Server</span>
              </div>
              <select
                value={selectedServer}
                onChange={(e) => setSelectedServer(e.target.value)}
                className="text-sm bg-transparent text-gray-900 dark:text-white font-medium focus:outline-none"
                disabled={isConnected}
              >
                {servers.map(server => (
                  <option key={server} value={server} className="bg-white dark:bg-gray-800">
                    {server}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">Plan</span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                {user.plan}
              </span>
            </div>
          </div>

          {isConnected && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-blue-700 dark:text-blue-300 text-center">
                Your connection is secure and encrypted
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileWidget;