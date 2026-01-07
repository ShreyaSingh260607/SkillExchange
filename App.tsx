
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TradeFeed from './components/TradeFeed';
import PostTradeForm from './components/PostTradeForm';
import LoginModal from './components/LoginModal';
import ChatModal from './components/ChatModal';
import { Trade, TradeType } from './types';

const INITIAL_TRADES: Trade[] = [
  {
    id: '1',
    title: 'Professional Web Dev help',
    category: 'Coding',
    type: TradeType.GIVE,
    description: 'I can help you build your React portfolio. Looking to learn authentic Italian cooking in return.',
    user: 'Alex Rivers',
    date: '2024-05-10',
  },
  {
    id: '2',
    title: 'Guitar Basics for Beginners',
    category: 'Music',
    type: TradeType.GIVE,
    description: 'Learn the first 5 chords you need to know. Would love help with graphic design for my band.',
    user: 'Sarah Smith',
    date: '2024-05-12',
  },
  {
    id: '3',
    title: 'Seeking Python Mentor',
    category: 'Coding',
    type: TradeType.TAKE,
    description: 'I am a beginner in Python. I can offer personal training sessions (Certified PT).',
    user: 'David Chen',
    date: '2024-05-15',
  },
];

const App: React.FC = () => {
  const [trades, setTrades] = useState<Trade[]>(INITIAL_TRADES);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [activeChatTrade, setActiveChatTrade] = useState<Trade | null>(null);

  const handleAddTrade = (newTrade: Trade) => {
    setTrades([newTrade, ...trades]);
    document.getElementById('feed')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConnect = (trade: Trade) => {
    setActiveChatTrade(trade);
  };

  return (
    <div className="min-h-screen">
      <Navbar onLoginClick={() => setIsLoginModalOpen(true)} />
      
      <Hero />
      
      <main>
        <TradeFeed trades={trades} onConnect={handleConnect} />
        <PostTradeForm onAddTrade={handleAddTrade} />
      </main>
      
      <footer className="bg-white py-12 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
            <span className="text-xl font-medium text-gray-800">SkillExchange</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 SkillExchange. Built for the future of learning.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />

      <ChatModal 
        trade={activeChatTrade} 
        onClose={() => setActiveChatTrade(null)} 
      />
    </div>
  );
};

export default App;
