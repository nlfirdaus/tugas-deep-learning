import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Calculator from './components/Calculator';
import WordPrediction from './components/WordPrediction';
import StockPrediction from './components/StockPrediction';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState(1);

  const renderContent = () => {
    switch (activeMenu) {
      case 1:
        return <Calculator />;
      case 2:
        return <WordPrediction />;
      case 3:
        return <StockPrediction />;
      default:
        return <Calculator />;
    }
  };

  return (
    <div className="app">
      <Sidebar 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />
      
      <div className={`main-content ${!sidebarOpen ? 'full' : ''}`}>
        <header className="header">
          <button 
            className="hamburger" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="header-content">
            <h1>Tugas Mata Kuliah Deep Learning</h1>
            <div className="header-subtitle">
              Naufal Firdaus • 51422222 • 4IA03
            </div>
          </div>
        </header>

        <div className="content-area">
          <div className="content-card">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}