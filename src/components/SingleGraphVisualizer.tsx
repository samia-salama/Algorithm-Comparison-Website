import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface Node {
  id: string;
  x: number;
  y: number;
  distance: number;
  previous: string | null;
  visited: boolean;
}

interface Edge {
  from: string;
  to: string;
  weight: number;
}

interface SingleGraphVisualizerProps {
  algorithm: 'dijkstra' | 'bellman-ford';
  isPlaying: boolean;
  speed: number;
  hasNegativeWeights: boolean;
  resetTrigger: number;
}

export function SingleGraphVisualizer({
  algorithm,
  isPlaying,
  speed,
  hasNegativeWeights,
  resetTrigger,
}: SingleGraphVisualizerProps) {
  const [nodes, setNodes] = useState<Record<string, Node>>({});
  const [edges, setEdges] = useState<Edge[]>([]);
  const [currentNode, setCurrentNode] = useState<string | null>(null);
  const [currentEdge, setCurrentEdge] = useState<{ from: string; to: string } | null>(null);
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [hasNegativeCycle, setHasNegativeCycle] = useState(false);
  const [pathNodes, setPathNodes] = useState<string[]>([]);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize graph
  useEffect(() => {
    initializeGraph();
  }, [hasNegativeWeights, resetTrigger]);

  // Control animation
  useEffect(() => {
    if (isPlaying && !completed) {
      animationRef.current = setTimeout(() => {
        runAlgorithmStep();
      }, 1000 / speed);
    }
    return () => {
      if (animationRef.current) clearTimeout(animationRef.current);
    };
  }, [isPlaying, step, speed, completed]);

  const initializeGraph = () => {
    // Create a sample graph
    const graphNodes: Record<string, Node> = {
      A: { id: 'A', x: 100, y: 200, distance: 0, previous: null, visited: false },
      B: { id: 'B', x: 250, y: 100, distance: Infinity, previous: null, visited: false },
      C: { id: 'C', x: 250, y: 300, distance: Infinity, previous: null, visited: false },
      D: { id: 'D', x: 400, y: 100, distance: Infinity, previous: null, visited: false },
      E: { id: 'E', x: 400, y: 300, distance: Infinity, previous: null, visited: false },
      F: { id: 'F', x: 550, y: 200, distance: Infinity, previous: null, visited: false },
    };

    const graphEdges: Edge[] = hasNegativeWeights
      ? [
          { from: 'A', to: 'B', weight: 4 },
          { from: 'A', to: 'C', weight: 2 },
          { from: 'B', to: 'D', weight: 5 },
          { from: 'C', to: 'B', weight: -3 },
          { from: 'C', to: 'E', weight: 6 },
          { from: 'D', to: 'F', weight: 3 },
          { from: 'E', to: 'D', weight: 1 },
          { from: 'E', to: 'F', weight: 2 },
        ]
      : [
          { from: 'A', to: 'B', weight: 4 },
          { from: 'A', to: 'C', weight: 2 },
          { from: 'B', to: 'D', weight: 5 },
          { from: 'C', to: 'B', weight: 1 },
          { from: 'C', to: 'E', weight: 6 },
          { from: 'D', to: 'F', weight: 3 },
          { from: 'E', to: 'D', weight: 1 },
          { from: 'E', to: 'F', weight: 2 },
        ];

    setNodes(graphNodes);
    setEdges(graphEdges);
    setStep(0);
    setCompleted(false);
    setHasNegativeCycle(false);
    setCurrentNode(null);
    setCurrentEdge(null);
    setPathNodes([]);
  };

  const runAlgorithmStep = () => {
    if (algorithm === 'dijkstra') {
      runDijkstraStep();
    } else {
      runBellmanFordStep();
    }
  };

  const runDijkstraStep = () => {
    const unvisited = Object.values(nodes).filter((n) => !n.visited);
    if (unvisited.length === 0) {
      setCompleted(true);
      highlightShortestPath();
      return;
    }

    // Find node with minimum distance
    const current = unvisited.reduce((min, node) =>
      node.distance < min.distance ? node : min
    );

    if (current.distance === Infinity) {
      setCompleted(true);
      highlightShortestPath();
      return;
    }

    setCurrentNode(current.id);

    // Update neighbors
    const neighbors = edges.filter((e) => e.from === current.id);
    const updatedNodes = { ...nodes };

    neighbors.forEach((edge) => {
      const neighbor = updatedNodes[edge.to];
      if (!neighbor.visited) {
        const newDistance = current.distance + edge.weight;
        if (newDistance < neighbor.distance) {
          neighbor.distance = newDistance;
          neighbor.previous = current.id;
          setCurrentEdge({ from: edge.from, to: edge.to });
        }
      }
    });

    updatedNodes[current.id].visited = true;
    setNodes(updatedNodes);
    setStep((s) => s + 1);
  };

  const runBellmanFordStep = () => {
    const totalNodes = Object.keys(nodes).length;
    const totalSteps = totalNodes - 1 + 1; // V-1 iterations + 1 negative cycle check

    if (step >= totalSteps * edges.length) {
      setCompleted(true);
      highlightShortestPath();
      return;
    }

    const iteration = Math.floor(step / edges.length);
    const edgeIndex = step % edges.length;

    if (iteration < totalNodes - 1) {
      // Relaxation step
      const edge = edges[edgeIndex];
      const updatedNodes = { ...nodes };
      const u = updatedNodes[edge.from];
      const v = updatedNodes[edge.to];

      setCurrentEdge({ from: edge.from, to: edge.to });
      setCurrentNode(edge.from);

      if (u.distance !== Infinity && u.distance + edge.weight < v.distance) {
        v.distance = u.distance + edge.weight;
        v.previous = edge.from;
        updatedNodes[v.id].visited = true;
      }

      setNodes(updatedNodes);
    } else {
      // Negative cycle detection
      const edge = edges[edgeIndex];
      const u = nodes[edge.from];
      const v = nodes[edge.to];

      if (u.distance !== Infinity && u.distance + edge.weight < v.distance) {
        setHasNegativeCycle(true);
        setCompleted(true);
        return;
      }
    }

    setStep((s) => s + 1);
  };

  const highlightShortestPath = () => {
    const path: string[] = [];
    let current = 'F'; // Target node

    while (current !== null) {
      path.unshift(current);
      const node = nodes[current];
      current = node.previous || '';
      if (current === '') break;
    }

    setPathNodes(path);
  };

  const isInShortestPath = (nodeId: string) => {
    return pathNodes.includes(nodeId);
  };

  const isEdgeInShortestPath = (from: string, to: string) => {
    for (let i = 0; i < pathNodes.length - 1; i++) {
      if (pathNodes[i] === from && pathNodes[i + 1] === to) {
        return true;
      }
    }
    return false;
  };

  const algorithmColor = algorithm === 'dijkstra' ? 'blue' : 'purple';

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-6">
      {/* Status */}
      {completed && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          {hasNegativeCycle ? (
            <div className="flex items-center gap-2 text-red-400 bg-red-900/20 rounded-lg p-3 border border-red-700/30">
              <XCircle className="w-5 h-5" />
              <span className="text-sm">Negative Cycle Detected!</span>
            </div>
          ) : algorithm === 'dijkstra' && hasNegativeWeights ? (
            <div className="flex items-center gap-2 text-yellow-400 bg-yellow-900/20 rounded-lg p-3 border border-yellow-700/30">
              <AlertTriangle className="w-5 h-5" />
              <span className="text-sm">Warning: Result may be incorrect due to negative weights</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-green-400 bg-green-900/20 rounded-lg p-3 border border-green-700/30">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">Algorithm Completed Successfully</span>
            </div>
          )}
        </motion.div>
      )}

      {/* SVG Graph */}
      <div className="bg-gray-900/50 rounded-lg p-6 min-h-[400px] relative overflow-hidden">
        <svg width="100%" height="400" viewBox="0 0 650 400">
          {/* Edges */}
          {edges.map((edge, index) => {
            const fromNode = nodes[edge.from];
            const toNode = nodes[edge.to];
            if (!fromNode || !toNode) return null;

            const isActive = currentEdge?.from === edge.from && currentEdge?.to === edge.to;
            const isInPath = isEdgeInShortestPath(edge.from, edge.to);

            // Calculate arrow position
            const dx = toNode.x - fromNode.x;
            const dy = toNode.y - fromNode.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            const unitX = dx / length;
            const unitY = dy / length;
            const arrowStart = 30;
            const arrowEnd = length - 30;

            const edgeColor = isInPath
              ? algorithmColor === 'blue'
                ? '#3b82f6'
                : '#a855f7'
              : isActive
              ? '#10b981'
              : '#4b5563';

            return (
              <g key={index}>
                <motion.line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={edgeColor}
                  strokeWidth={isInPath ? 3 : isActive ? 3 : 2}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                />
                {/* Arrow */}
                <polygon
                  points="0,-4 8,0 0,4"
                  fill={edgeColor}
                  transform={`translate(${fromNode.x + unitX * arrowEnd}, ${
                    fromNode.y + unitY * arrowEnd
                  }) rotate(${Math.atan2(dy, dx) * (180 / Math.PI)})`}
                />
                {/* Weight label */}
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 + 0.3 }}
                >
                  <circle
                    cx={fromNode.x + dx * 0.5}
                    cy={fromNode.y + dy * 0.5}
                    r="16"
                    fill="#1f2937"
                    stroke={edge.weight < 0 ? '#ef4444' : '#374151'}
                    strokeWidth="2"
                  />
                  <text
                    x={fromNode.x + dx * 0.5}
                    y={fromNode.y + dy * 0.5}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs"
                    fill={edge.weight < 0 ? '#ef4444' : '#9ca3af'}
                  >
                    {edge.weight}
                  </text>
                </motion.g>
              </g>
            );
          })}

          {/* Nodes */}
          {Object.values(nodes).map((node, index) => {
            const isActive = currentNode === node.id;
            const isInPath = isInShortestPath(node.id);
            const isStart = node.id === 'A';
            const isEnd = node.id === 'F';

            const nodeColor = isStart
              ? '#059669'
              : isEnd
              ? '#dc2626'
              : isInPath
              ? algorithmColor === 'blue'
                ? '#3b82f6'
                : '#a855f7'
              : node.visited
              ? '#374151'
              : '#1f2937';

            return (
              <motion.g
                key={node.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="28"
                  fill={nodeColor}
                  stroke={
                    isActive
                      ? '#fbbf24'
                      : isInPath
                      ? algorithmColor === 'blue'
                        ? '#60a5fa'
                        : '#c084fc'
                      : '#4b5563'
                  }
                  strokeWidth={isActive ? 4 : 3}
                  animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                />
                <text
                  x={node.x}
                  y={node.y - 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-sm"
                  fill="white"
                >
                  {node.id}
                </text>
                <text
                  x={node.x}
                  y={node.y + 10}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs"
                  fill="#9ca3af"
                >
                  {node.distance === Infinity ? '∞' : node.distance}
                </text>
              </motion.g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-2 right-2 bg-gray-800/90 backdrop-blur-sm rounded-lg p-3 text-xs space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-green-600 border-2 border-gray-600"></div>
            <span>Start (A)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-red-600 border-2 border-gray-600"></div>
            <span>End (F)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full border-4 border-yellow-500 bg-gray-800"></div>
            <span>Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full border-2 border-gray-600 ${
                algorithmColor === 'blue' ? 'bg-blue-600' : 'bg-purple-600'
              }`}
            ></div>
            <span>Path</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="bg-gray-900/50 rounded p-3">
          <div className="text-gray-400 mb-1">Steps</div>
          <div className="text-xl">{step}</div>
        </div>
        <div className="bg-gray-900/50 rounded p-3">
          <div className="text-gray-400 mb-1">Distance (A → F)</div>
          <div className="text-xl">
            {nodes.F?.distance === Infinity ? '∞' : nodes.F?.distance || 0}
          </div>
        </div>
      </div>
    </div>
  );
}
