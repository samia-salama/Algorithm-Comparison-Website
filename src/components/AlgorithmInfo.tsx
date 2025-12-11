import React from 'react';
import { motion } from 'motion/react';
import { Clock, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

interface AlgorithmInfoProps {
  hasNegativeWeights: boolean;
}

export function AlgorithmInfo({ hasNegativeWeights }: AlgorithmInfoProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6 mb-6">
      {/* Dijkstra's Algorithm */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 backdrop-blur-sm rounded-lg border border-blue-700/50 p-6"
      >
        <h3 className="text-lg mb-3 flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          Dijkstra's Algorithm
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-gray-300">Time Complexity</div>
              <div className="text-gray-400">O((V + E) log V) with priority queue</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingUp className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-gray-300">Space Complexity</div>
              <div className="text-gray-400">O(V)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            {hasNegativeWeights ? (
              <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
            ) : (
              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
            )}
            <div>
              <div className="text-gray-300">Negative Weights</div>
              <div className={hasNegativeWeights ? 'text-yellow-400' : 'text-gray-400'}>
                {hasNegativeWeights
                  ? 'Not supported - may give incorrect results'
                  : 'Works correctly without negative weights'}
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-blue-700/30">
            <p className="text-gray-400 text-xs leading-relaxed">
              Uses a greedy approach with a priority queue. Always picks the unvisited node with
              the smallest tentative distance. Fast but cannot handle negative edge weights.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bellman-Ford Algorithm */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-sm rounded-lg border border-purple-700/50 p-6"
      >
        <h3 className="text-lg mb-3 flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          Bellman-Ford Algorithm
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-gray-300">Time Complexity</div>
              <div className="text-gray-400">O(V × E)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingUp className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-gray-300">Space Complexity</div>
              <div className="text-gray-400">O(V)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-gray-300">Negative Weights</div>
              <div className="text-gray-400">
                Fully supported - can detect negative cycles
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-purple-700/30">
            <p className="text-gray-400 text-xs leading-relaxed">
              Relaxes all edges V-1 times. Slower than Dijkstra but handles negative weights and
              detects negative cycles, making it more versatile.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
