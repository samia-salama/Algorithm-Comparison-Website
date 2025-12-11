import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Package, Wifi, ArrowRight } from 'lucide-react';

type Page = 'introduction' | 'dijkstra' | 'bellman-ford' | 'comparison';

interface IntroductionPageProps {
  onPageChange: (page: Page) => void;
}

export function IntroductionPage({ onPageChange }: IntroductionPageProps) {
  const [highlightedPath, setHighlightedPath] = useState<number[]>([]);

  useEffect(() => {
    // Animate the shortest path
    const timer = setTimeout(() => {
      setHighlightedPath([0, 1, 2, 3, 4]);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const useCases = [
    {
      icon: Navigation,
      title: 'GPS Navigation',
      description: 'Finding the fastest route between two locations in map applications',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Wifi,
      title: 'Network Routing',
      description: 'Determining optimal data packet routes across internet networks',
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Package,
      title: 'Supply Chain',
      description: 'Optimizing delivery routes and minimizing transportation costs',
      color: 'from-green-600 to-emerald-600',
    },
    {
      icon: MapPin,
      title: 'Urban Planning',
      description: 'Planning infrastructure and analyzing traffic flow patterns',
      color: 'from-orange-600 to-red-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <div className="space-y-8 relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4 py-8"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="text-5xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          The Shortest Path Problem
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-gray-400 max-w-3xl mx-auto"
        >
          A fundamental challenge in computer science: finding the minimum-cost path between two
          nodes in a weighted graph
        </motion.p>
      </motion.div>

      {/* Description Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8"
      >
        <h2 className="text-2xl mb-4">What is the Shortest Path Problem?</h2>
        <div className="space-y-4 text-gray-300">
          <p>
            The shortest path problem involves finding a path between two vertices (or nodes) in a
            graph such that the sum of the weights of its constituent edges is minimized. This is
            one of the most studied problems in graph theory and has numerous real-world
            applications.
          </p>
          <p>
            A <span className="text-blue-400">graph</span> consists of:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <span className="text-purple-400">Vertices (Nodes)</span>: Points representing
              locations or entities
            </li>
            <li>
              <span className="text-purple-400">Edges (Connections)</span>: Lines connecting
              vertices with associated weights or costs
            </li>
            <li>
              <span className="text-purple-400">Weights</span>: Numerical values representing
              distance, time, cost, or other metrics
            </li>
          </ul>
          <p>
            The challenge becomes more complex when dealing with{' '}
            <span className="text-red-400">negative edge weights</span>, which can represent
            scenarios like discounts, refunds, or downhill slopes. Not all algorithms can handle
            negative weights correctly.
          </p>
        </div>
      </motion.div>

      {/* Visualization Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8"
      >
        <h2 className="text-2xl mb-6">Visual Example</h2>
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Graph Visualization */}
          <div className="bg-gray-900/50 rounded-lg p-6">
            <svg width="100%" height="300" viewBox="0 0 400 300">
              {/* Edges */}
              <g>
                {/* A to B */}
                <line x1="50" y1="150" x2="150" y2="80" stroke="#4b5563" strokeWidth="2" />
                <text x="90" y="105" fill="#9ca3af" fontSize="12">4</text>
                
                {/* A to C */}
                <motion.line
                  x1="50"
                  y1="150"
                  x2="150"
                  y2="220"
                  stroke={highlightedPath.includes(0) ? '#3b82f6' : '#4b5563'}
                  strokeWidth={highlightedPath.includes(0) ? 3 : 2}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
                <text x="90" y="195" fill={highlightedPath.includes(0) ? '#3b82f6' : '#9ca3af'} fontSize="12">2</text>

                {/* B to D */}
                <motion.line
                  x1="150"
                  y1="80"
                  x2="250"
                  y2="80"
                  stroke={highlightedPath.includes(2) ? '#3b82f6' : '#4b5563'}
                  strokeWidth={highlightedPath.includes(2) ? 3 : 2}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                />
                <text x="195" y="70" fill={highlightedPath.includes(2) ? '#3b82f6' : '#9ca3af'} fontSize="12">5</text>

                {/* C to B */}
                <motion.line
                  x1="150"
                  y1="220"
                  x2="150"
                  y2="100"
                  stroke={highlightedPath.includes(1) ? '#3b82f6' : '#4b5563'}
                  strokeWidth={highlightedPath.includes(1) ? 3 : 2}
                />
                <text x="160" y="160" fill={highlightedPath.includes(1) ? '#3b82f6' : '#9ca3af'} fontSize="12">1</text>

                {/* C to E */}
                <line x1="150" y1="220" x2="250" y2="220" stroke="#4b5563" strokeWidth="2" />
                <text x="195" y="235" fill="#9ca3af" fontSize="12">6</text>

                {/* D to F */}
                <motion.line
                  x1="250"
                  y1="80"
                  x2="350"
                  y2="150"
                  stroke={highlightedPath.includes(3) ? '#3b82f6' : '#4b5563'}
                  strokeWidth={highlightedPath.includes(3) ? 3 : 2}
                />
                <text x="310" y="105" fill={highlightedPath.includes(3) ? '#3b82f6' : '#9ca3af'} fontSize="12">3</text>

                {/* E to D */}
                <line x1="250" y1="220" x2="250" y2="100" stroke="#4b5563" strokeWidth="2" />
                <text x="260" y="160" fill="#9ca3af" fontSize="12">1</text>

                {/* E to F */}
                <line x1="250" y1="220" x2="350" y2="150" stroke="#4b5563" strokeWidth="2" />
                <text x="310" y="195" fill="#9ca3af" fontSize="12">2</text>
              </g>

              {/* Nodes */}
              <g>
                {/* Node A */}
                <circle cx="50" cy="150" r="20" fill="#059669" stroke="#10b981" strokeWidth="3" />
                <text x="50" y="155" textAnchor="middle" fill="white" fontSize="16">A</text>

                {/* Node B */}
                <motion.circle
                  cx="150"
                  cy="80"
                  r="20"
                  fill={highlightedPath.includes(1) ? '#3b82f6' : '#1f2937'}
                  stroke={highlightedPath.includes(1) ? '#60a5fa' : '#4b5563'}
                  strokeWidth="3"
                  animate={highlightedPath.includes(1) ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                />
                <text x="150" y="85" textAnchor="middle" fill="white" fontSize="16">B</text>

                {/* Node C */}
                <motion.circle
                  cx="150"
                  cy="220"
                  r="20"
                  fill={highlightedPath.includes(0) ? '#3b82f6' : '#1f2937'}
                  stroke={highlightedPath.includes(0) ? '#60a5fa' : '#4b5563'}
                  strokeWidth="3"
                  animate={highlightedPath.includes(0) ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                />
                <text x="150" y="225" textAnchor="middle" fill="white" fontSize="16">C</text>

                {/* Node D */}
                <motion.circle
                  cx="250"
                  cy="80"
                  r="20"
                  fill={highlightedPath.includes(3) ? '#3b82f6' : '#1f2937'}
                  stroke={highlightedPath.includes(3) ? '#60a5fa' : '#4b5563'}
                  strokeWidth="3"
                  animate={highlightedPath.includes(3) ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
                <text x="250" y="85" textAnchor="middle" fill="white" fontSize="16">D</text>

                {/* Node E */}
                <circle cx="250" cy="220" r="20" fill="#1f2937" stroke="#4b5563" strokeWidth="3" />
                <text x="250" y="225" textAnchor="middle" fill="white" fontSize="16">E</text>

                {/* Node F */}
                <motion.circle
                  cx="350"
                  cy="150"
                  r="20"
                  fill={highlightedPath.includes(4) ? '#dc2626' : '#dc2626'}
                  stroke={highlightedPath.includes(4) ? '#ef4444' : '#ef4444'}
                  strokeWidth="3"
                  animate={highlightedPath.includes(4) ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5, delay: 0.4 }}
                />
                <text x="350" y="155" textAnchor="middle" fill="white" fontSize="16">F</text>
              </g>
            </svg>
          </div>

          {/* Explanation */}
          <div className="space-y-4">
            <div className="bg-gray-900/50 rounded-lg p-4 border-l-4 border-green-500">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">Start Node (A)</span>
              </div>
              <p className="text-sm text-gray-400">The origin point of our journey</p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-4 border-l-4 border-red-500">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm">End Node (F)</span>
              </div>
              <p className="text-sm text-gray-400">Our destination</p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: highlightedPath.length > 0 ? 1 : 0 }}
              className="bg-blue-900/30 rounded-lg p-4 border-l-4 border-blue-500"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Shortest Path: A → C → B → D → F</span>
              </div>
              <p className="text-sm text-gray-400">
                Total cost: 2 + 1 + 5 + 3 = <span className="text-blue-400">11</span>
              </p>
            </motion.div>

            <div className="pt-4">
              <p className="text-sm text-gray-300">
                Other possible paths exist (like A → B → D → F), but they have higher total costs.
                The shortest path algorithm efficiently finds the optimal route.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Use Cases Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl mb-6">Real-World Applications</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-6 hover:border-gray-600 transition-all group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${useCase.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-2">{useCase.title}</h3>
                    <p className="text-sm text-gray-400">{useCase.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl border border-blue-500/30 p-8 text-center"
      >
        <h2 className="text-2xl mb-4">Ready to Explore the Algorithms?</h2>
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
          Discover how Dijkstra's and Bellman-Ford algorithms solve the shortest path problem
          using different approaches, and learn when to use each one.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(59, 130, 246, 0.3)',
                '0 0 30px rgba(59, 130, 246, 0.5)',
                '0 0 20px rgba(59, 130, 246, 0.3)',
              ],
            }}
            transition={{
              boxShadow: { duration: 2, repeat: Infinity },
            }}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2"
            onClick={() => onPageChange('dijkstra')}
          >
            Explore Dijkstra's Algorithm
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(168, 85, 247, 0.3)',
                '0 0 30px rgba(168, 85, 247, 0.5)',
                '0 0 20px rgba(168, 85, 247, 0.3)',
              ],
            }}
            transition={{
              boxShadow: { duration: 2, repeat: Infinity, delay: 0.5 },
            }}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all flex items-center gap-2"
            onClick={() => onPageChange('bellman-ford')}
          >
            Explore Bellman-Ford
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}