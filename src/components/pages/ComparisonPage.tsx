import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GitCompare, Play, Pause, RotateCcw, CheckCircle, XCircle, Clock, Zap, Activity } from 'lucide-react';
import { GraphVisualizer } from '../GraphVisualizer';

export function ComparisonPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [hasNegativeWeights, setHasNegativeWeights] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleReset = () => {
    setIsPlaying(false);
    setResetTrigger((prev) => prev + 1);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="w-16 h-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center"
        >
          <GitCompare className="w-8 h-8" />
        </motion.div>
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl"
          >
            Algorithm Comparison
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400"
          >
            Side-by-Side Analysis
          </motion.p>
        </div>
      </motion.div>

      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8"
      >
        <h2 className="text-2xl mb-4">Understanding the Difference</h2>
        <p className="text-gray-300 mb-4">
          Both Dijkstra's and Bellman-Ford algorithms solve the shortest path problem, but they use
          different approaches and have different strengths and limitations. Watch them run
          side-by-side to see how they differ in execution.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-blue-900/20 border border-blue-700/30 rounded-lg p-4">
            <h3 className="text-lg mb-2 text-blue-300 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Dijkstra's: Greedy
            </h3>
            <p className="text-sm text-gray-300">
              Makes locally optimal choices at each step, always picking the closest unvisited node.
              Fast but limited to non-negative weights.
            </p>
          </div>
          <div className="bg-purple-900/20 border border-purple-700/30 rounded-lg p-4">
            <h3 className="text-lg mb-2 text-purple-300 flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Bellman-Ford: Dynamic Programming
            </h3>
            <p className="text-sm text-gray-300">
              Systematically relaxes all edges multiple times, building up the solution. Slower but
              handles negative weights and detects cycles.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Interactive Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-2xl mb-6">Interactive Side-by-Side Visualization</h2>

        {/* Controls */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 mb-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Play Both
                  </>
                )}
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </button>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-300">Speed:</label>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  className="w-32"
                />
                <span className="text-sm text-gray-400 w-8">{speed}x</span>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasNegativeWeights}
                  onChange={(e) => {
                    setHasNegativeWeights(e.target.checked);
                    handleReset();
                  }}
                  className="w-5 h-5 rounded accent-purple-600"
                />
                <span className="text-sm">Include Negative Weights</span>
              </label>
            </div>
          </div>
        </div>

        {/* Side-by-Side Visualizers */}
        <div className="grid lg:grid-cols-2 gap-6">
          <GraphVisualizer
            algorithm="dijkstra"
            isPlaying={isPlaying}
            speed={speed}
            hasNegativeWeights={hasNegativeWeights}
            resetTrigger={resetTrigger}
          />
          <GraphVisualizer
            algorithm="bellman-ford"
            isPlaying={isPlaying}
            speed={speed}
            hasNegativeWeights={hasNegativeWeights}
            resetTrigger={resetTrigger}
          />
        </div>
      </motion.div>

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8"
      >
        <h2 className="text-2xl mb-6">Detailed Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-4 px-4 text-gray-400">Feature</th>
                <th className="text-left py-4 px-4 text-blue-400">Dijkstra's Algorithm</th>
                <th className="text-left py-4 px-4 text-purple-400">Bellman-Ford Algorithm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Approach</td>
                <td className="py-4 px-4">
                  <span className="bg-blue-900/30 text-blue-300 px-3 py-1 rounded-full text-xs">
                    Greedy
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="bg-purple-900/30 text-purple-300 px-3 py-1 rounded-full text-xs">
                    Dynamic Programming
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Time Complexity</td>
                <td className="py-4 px-4">
                  <code className="bg-gray-900/50 px-2 py-1 rounded text-blue-300">
                    O((V + E) log V)
                  </code>
                  <p className="text-xs text-gray-400 mt-1">With priority queue</p>
                </td>
                <td className="py-4 px-4">
                  <code className="bg-gray-900/50 px-2 py-1 rounded text-purple-300">
                    O(V × E)
                  </code>
                  <p className="text-xs text-gray-400 mt-1">Always</p>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Space Complexity</td>
                <td className="py-4 px-4">
                  <code className="bg-gray-900/50 px-2 py-1 rounded text-blue-300">O(V)</code>
                </td>
                <td className="py-4 px-4">
                  <code className="bg-gray-900/50 px-2 py-1 rounded text-purple-300">O(V)</code>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Negative Weights</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-red-400">
                    <XCircle className="w-4 h-4" />
                    Not Supported
                  </div>
                  <p className="text-xs text-gray-400 mt-1">May give incorrect results</p>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    Fully Supported
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Handles correctly</p>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Negative Cycle Detection</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-red-400">
                    <XCircle className="w-4 h-4" />
                    No
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    Yes
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Can detect and report cycles</p>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Performance</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-green-400">
                    <Zap className="w-4 h-4" />
                    Faster
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Especially for sparse graphs</p>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Clock className="w-4 h-4" />
                    Slower
                  </div>
                  <p className="text-xs text-gray-400 mt-1">But more versatile</p>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Implementation</td>
                <td className="py-4 px-4 text-gray-300">
                  More complex
                  <p className="text-xs text-gray-400 mt-1">Requires priority queue</p>
                </td>
                <td className="py-4 px-4 text-gray-300">
                  Simpler
                  <p className="text-xs text-gray-400 mt-1">Straightforward loops</p>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Best Use Case</td>
                <td className="py-4 px-4 text-gray-300">
                  Non-negative weighted graphs
                  <p className="text-xs text-gray-400 mt-1">GPS, road networks, network routing</p>
                </td>
                <td className="py-4 px-4 text-gray-300">
                  Graphs with negative weights
                  <p className="text-xs text-gray-400 mt-1">
                    Currency exchange, arbitrage detection
                  </p>
                </td>
              </tr>

              <tr className="hover:bg-gray-900/30 transition-colors">
                <td className="py-4 px-4 font-medium">Graph Type</td>
                <td className="py-4 px-4 text-gray-300">
                  Directed or Undirected
                  <p className="text-xs text-gray-400 mt-1">Works with both</p>
                </td>
                <td className="py-4 px-4 text-gray-300">
                  Directed or Undirected
                  <p className="text-xs text-gray-400 mt-1">Works with both</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* When to Use What */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid md:grid-cols-2 gap-6"
      >
        <div className="bg-blue-900/20 backdrop-blur-sm rounded-xl border border-blue-700/30 p-6">
          <h3 className="text-xl mb-4 text-blue-300">Use Dijkstra's When:</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span>All edge weights are non-negative</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span>Performance is critical (need faster execution)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span>Working with large sparse graphs</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span>Real-time applications (GPS, gaming)</span>
            </li>
          </ul>
        </div>

        <div className="bg-purple-900/20 backdrop-blur-sm rounded-xl border border-purple-700/30 p-6">
          <h3 className="text-xl mb-4 text-purple-300">Use Bellman-Ford When:</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <span>Graph has negative edge weights</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <span>Need to detect negative cycles</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <span>Working with currency exchange or arbitrage</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <span>Simpler implementation is preferred</span>
            </li>
          </ul>
        </div>
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20 backdrop-blur-sm rounded-xl border border-gray-700 p-8 text-center"
      >
        <h2 className="text-2xl mb-4">Key Takeaway</h2>
        <p className="text-gray-300 max-w-3xl mx-auto">
          Choose <span className="text-blue-400">Dijkstra's</span> for speed when you have
          non-negative weights. Choose <span className="text-purple-400">Bellman-Ford</span> when
          you need to handle negative weights or detect negative cycles. Both algorithms are
          fundamental tools in computer science with their own strengths and ideal use cases.
        </p>
      </motion.div>
    </div>
  );
}