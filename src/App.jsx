import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Page imports
import Landing from './pages/Landing';
import Memories from './pages/Memories';
import Graph from './pages/Graph';
import SpidermanQuiz from './pages/SpidermanQuiz';
import Letters from './pages/Letters';
import Favorites from './pages/Favorites';
import StarMap from './pages/StarMap';
import DreamBoard from './pages/DreamBoard';
import Finale from './pages/Finale';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/graph" element={<Graph />} />
        <Route path="/quiz" element={<SpidermanQuiz />} />
        <Route path="/letters" element={<Letters />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/starmap" element={<StarMap />} />
        <Route path="/dream" element={<DreamBoard />} />
        <Route path="/finale" element={<Finale />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
