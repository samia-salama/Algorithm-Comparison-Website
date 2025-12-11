import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { SingleGraphVisualizer } from '../SingleGraphVisualizer';

export function DijkstraPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleReset = () => {
    setIsPlaying(false);
    setResetTrigger((prev) => prev + 1);
  };

  const steps = [
    'Initialize all distances to infinity, except the source node (distance = 0)',
    'Select the unvisited node with the smallest distance',
    'For each neighbor of the current node, calculate the distance through current node',
    'If the calculated distance is less than the known distance, update it',
    'Mark the current node as visited',
    'Repeat steps 2-5 until all nodes are visited or destination is reached',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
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
          className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center"
        >
          <Zap className="w-8 h-8" />
        </motion.div>
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl"
          >
            Dijkstra's Algorithm
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400"
          >
            Greedy Approach to Shortest Path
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
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          Concept Explanation
        </h2>
        <div className="space-y-4 text-gray-300">
          <p>
            Dijkstra's algorithm is a <span className="text-blue-400">greedy algorithm</span> that
            finds the shortest path from a source node to all other nodes in a weighted graph with
            non-negative edge weights. It was conceived by computer scientist Edsger W. Dijkstra in
            1956.
          </p>
          <p>
            The algorithm maintains a set of visited nodes and continuously selects the unvisited
            node with the smallest tentative distance. It then examines all of its neighbors and
            updates their distances if a shorter path is found.
          </p>
          <div className="bg-blue-900/20 border border-blue-700/30 rounded-lg p-4 mt-4">
            <h3 className="text-lg mb-2 text-blue-300">Key Characteristics:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Uses a greedy approach - always picks the closest unvisited node</li>
              <li>Works only with non-negative edge weights</li>
              <li>
                Time complexity: O((V + E) log V) with a priority queue, where V is vertices and E
                is edges
              </li>
              <li>Guarantees the shortest path for graphs without negative weights</li>
              <li>More efficient than Bellman-Ford for graphs without negative edges</li>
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
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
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
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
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
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          Pseudocode
        </h2>
        <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm overflow-x-auto">
          <pre className="text-gray-300">
            <code>
              {`function Dijkstra(Graph, source):
    
    // Initialize distances
    for each vertex v in Graph:
        dist[v] ← INFINITY
        prev[v] ← NULL
        add v to Q (unvisited set)
    
    dist[source] ← 0
    
    // Main loop
    while Q is not empty:
        // Select vertex with minimum distance
        u ← vertex in Q with minimum dist[u]
        remove u from Q
        
        // Update distances to neighbors
        for each neighbor v of u still in Q:
            alt ← dist[u] + weight(u, v)
            
            if alt < dist[v]:
                dist[v] ← alt
                prev[v] ← u
    
    return dist[], prev[]`}
            </code>
          </pre>
        </div>
        <div className="mt-4 flex items-start gap-3 text-sm text-gray-400 bg-blue-900/20 rounded-lg p-4">
          <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" />
          <p>
            <span className="text-blue-300">Time Complexity:</span> O((V + E) log V) with a binary
            heap priority queue, or O(V²) with a simple array implementation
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
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          Interactive Visualization
        </h2>

        {/* Controls */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 mb-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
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
          </div>
        </div>

        {/* Visualizer */}
        <SingleGraphVisualizer
          algorithm="dijkstra"
          isPlaying={isPlaying}
          speed={speed}
          resetTrigger={resetTrigger}
          hasNegativeWeights={false}
        />
      </motion.div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-yellow-900/20 backdrop-blur-sm rounded-xl border border-yellow-700/30 p-6"
      >
        <h3 className="text-lg mb-3 text-yellow-300">⚠️ Important Limitations</h3>
        <div className="space-y-2 text-sm text-gray-300">
          <p>
            <strong>Negative Weights:</strong> Dijkstra's algorithm does NOT work correctly with
            negative edge weights. The greedy approach can lead to incorrect results because it
            assumes once a node is visited, the shortest path to it has been found.
          </p>
          <p>
            <strong>When to Use:</strong> Use Dijkstra's algorithm when you have a graph with
            non-negative edge weights and need an efficient solution. For graphs with negative
            weights, use Bellman-Ford instead.
          </p>
        </div>
      </motion.div>
    </div>
  );
}