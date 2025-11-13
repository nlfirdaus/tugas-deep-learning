import React from 'react';
import { Calculator, Brain, TrendingUp } from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen, activeMenu, setActiveMenu }) => {
  const menuItems = [
    { id: 1, name: 'Calculator Operator Logika', icon: Calculator },
    { id: 2, name: 'Prediksi Kata dengan Bidirectional', icon: Brain },
    { id: 3, name: 'Prediksi Harga Saham', icon: TrendingUp }
  ];

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Daftar Tugas:</h2>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveMenu(item.id);
                if (window.innerWidth < 768) {
                  setIsOpen(false);
                }
              }}
            >
              <item.icon size={20} />
              <span>{item.id}. {item.name}</span>
            </button>
          ))}
        </nav>
      </div>
      {isOpen && <div className="overlay" onClick={() => setIsOpen(false)} />}
    </>
  );
};

export default Sidebar;