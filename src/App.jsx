import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import LandingPage from './pages/LandingPage';
import NewsletterPage from './pages/NewsletterPage';
import ChatPage from './pages/ChatPage'; // 1. Import the new ChatPage
import Info from './pages/Info';
import NewsPage from './pages/NewsPage';
// import Auth from './pages/Auth';

const App = () => {
  return (
    <div className='h-full w-full'>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/newsletter" element={<NewsletterPage />} />
          <Route path="/chat" element={<ChatPage />} /> {/* 2. Add the route for the chat page */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/info" element={<Info />} />
          <Route path="/news" element={<NewsPage />} />

        </Routes>
      </Router>
    </div>
  );
};

export default App;