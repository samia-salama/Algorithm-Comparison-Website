import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { SingleGraphVisualizer } from '../SingleGraphVisualizer';

export function BellmanFordPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [hasNegativeWeights, setHasNegativeWeights] = useState(true);

  const handleReset = () => {
    setIsPlaying(false);
    setResetTrigger((prev) => prev + 1);
  };

  const steps = [
    'Initialize all distances to infinity, except the source node (distance = 0)',
    'Repeat V-1 times (where V is the number of vertices):',
    '  - For each edge (u, v) with weight w:',
    '    - If dist[u] + w < dist[v], then update dist[v] = dist[u] + w',
    'Check for negative-weight cycles by iterating through all edges one more time',
    'If any distance can still be updated, a negative cycle exists',
  ];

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
          className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center"
        >
          <Activity className="w-8 h-8" />
        </motion.div>
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl"
          >
            Bellman-Ford Algorithm
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400"
          >
            Dynamic Programming Approach to Shortest Path
          </motion.p>
        </div>
      </motion.div>

      {/* Concept Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8"
      >
        <h2 className="text-2xl mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          Concept Explanation
        </h2>
        <div className="space-y-4 text-gray-300">
          <p>
            The Bellman-Ford algorithm uses a{' '}
            <span className="text-purple-400">dynamic programming approach</span> to find the
            shortest paths from a source vertex to all other vertices in a weighted graph. Unlike
            Dijkstra's algorithm, it can handle graphs with negative edge weights.
          </p>
          <p>
            Named after Richard Bellman and Lester Ford Jr., this algorithm works by repeatedly
            relaxing all edges in the graph. The key insight is that the shortest path from the
            source to any vertex uses at most V-1 edges (where V is the number of vertices).
          </p>
          <p>
            The algorithm performs <span className="text-purple-400">V-1 iterations</span> of edge
            relaxations, where each iteration considers all edges. After V-1 iterations, all
            shortest paths are found. A final iteration checks for negative-weight cycles.
          </p>
          <div className="bg-purple-900/20 border border-purple-700/30 rounded-lg p-4 mt-4">
            <h3 className="text-lg mb-2 text-purple-300">Key Characteristics:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Uses dynamic programming - builds solution by solving subproblems</li>
              <li>Works with negative edge weights</li>
              <li>Can detect negative-weight cycles</li>
              <li>Time complexity: O(V × E), where V is vertices and E is edges</li>
              <li>Slower than Dijkstra but more versatile</li>
              <li>Guarantees correct results even with negative weights (if no negative cycles)</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8"
      >
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          Algorithm Steps
        </h2>
        <div className="space-y-3">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex gap-4 items-start bg-gray-900/50 rounded-lg p-4 hover:bg-gray-900/70 transition-all"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm">{index + 1}</span>
              </div>
              <p className="text-gray-300 pt-1">{step}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Pseudocode */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-8"
      >
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          Pseudocode
        </h2>
        <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm overflow-x-auto">
          <pre className="text-gray-300">
            <code>
              {`function BellmanFord(Graph, source):
    
    // Initialize distances
    for each vertex v in Graph:
        dist[v] ← INFINITY
        prev[v] ← NULL
    
    dist[source] ← 0
    
    // Relax edges V-1 times
    for i from 1 to |V| - 1:
        for each edge (u, v) with weight w in Graph:
            if dist[u] + w < dist[v]:
                dist[v] ← dist[u] + w
                prev[v] ← u
    
    // Check for negative-weight cycles
    for each edge (u, v) with weight w in Graph:
        if dist[u] + w < dist[v]:
            return "Graph contains negative-weight cycle"
    
    return dist[], prev[]`}
            </code>
          </pre>
        </div>
        <div className="mt-4 flex items-start gap-3 text-sm text-gray-400 bg-purple-900/20 rounded-lg p-4">
          <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-purple-400" />
          <p>
            <span className="text-purple-300">Time Complexity:</span> O(V × E) where V is the
            number of vertices and E is the number of edges. This is slower than Dijkstra's but
            necessary for handling negative weights.
          </p>
        </div>
      </motion.div>

      {/* Visualization Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          Interactive Visualization
        </h2>

        {/* Controls */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 mb-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Play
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

        {/* Visualizer */}
        <SingleGraphVisualizer
          algorithm="bellman-ford"
          isPlaying={isPlaying}
          speed={speed}
          resetTrigger={resetTrigger}
          hasNegativeWeights={hasNegativeWeights}
        />
      </motion.div>

      {/* Advantages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-green-900/20 backdrop-blur-sm rounded-xl border border-green-700/30 p-6"
      >
        <h3 className="text-lg mb-3 text-green-300">✓ Key Advantages</h3>
        <div className="space-y-2 text-sm text-gray-300">
          <p>
            <strong>Handles Negative Weights:</strong> Unlike Dijkstra's algorithm, Bellman-Ford
            correctly handles graphs with negative edge weights, making it suitable for scenarios
            like currency exchange or elevation changes.
          </p>
          <p>
            <strong>Negative Cycle Detection:</strong> The algorithm can detect if a negative-weight
            cycle exists in the graph, which is important because such cycles mean there is no
            shortest path (you can keep going around the cycle to get infinitely small distances).
          </p>
          <p>
            <strong>Simpler Implementation:</strong> The algorithm has a more straightforward
            implementation compared to Dijkstra's, as it doesn't require a priority queue data
            structure.
          </p>
        </div>
      </motion.div>
    </div>
  );
}