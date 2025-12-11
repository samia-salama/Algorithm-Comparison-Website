import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { IntroductionPage } from './components/pages/IntroductionPage';
import { DijkstraPage } from './components/pages/DijkstraPage';
import { BellmanFordPage } from './components/pages/BellmanFordPage';
import { ComparisonPage } from './components/pages/ComparisonPage';

type Page = 'introduction' | 'dijkstra' | 'bellman-ford' | 'comparison';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('introduction');

  const renderPage = () => {
    switch (currentPage) {
      case 'introduction':
        return <IntroductionPage onPageChange={setCurrentPage} />;
      case 'dijkstra':
        return <DijkstraPage />;
      case 'bellman-ford':
        return <BellmanFordPage />;
      case 'comparison':
        return <ComparisonPage />;
      default:
        return <IntroductionPage onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderPage()}
      </main>
    </div>
  );
}