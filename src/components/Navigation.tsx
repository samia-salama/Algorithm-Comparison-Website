import React from 'react';
import { motion } from 'motion/react';
import { Home, Zap, Activity, GitCompare } from 'lucide-react';

type Page = 'introduction' | 'dijkstra' | 'bellman-ford' | 'comparison';

interface NavigationProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const navItems = [
    { id: 'introduction' as Page, label: 'Introduction', icon: Home },
    { id: 'dijkstra' as Page, label: "Dijkstra's Algorithm", icon: Zap },
    { id: 'bellman-ford' as Page, label: 'Bellman-Ford Algorithm', icon: Activity },
    { id: 'comparison' as Page, label: 'Comparison', icon: GitCompare },
  ];

  return (
    <nav className="bg-gray-900/80 backdrop-blur-md border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
              className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center"
            >
              <Activity className="w-6 h-6" />
            </motion.div>
            <div>
              <h1 className="text-lg">Shortest Path Algorithms</h1>
              <p className="text-xs text-gray-400">Interactive Visualization</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-2"
          >
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => onPageChange(item.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10 text-sm hidden lg:inline">{item.label}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </nav>
  );
}