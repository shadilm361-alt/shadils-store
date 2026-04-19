import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gamesData } from '../data/games';
import { useStore } from '../context/StoreContext';
import './Header.css';

const Header = () => {
  const { activeFilter, setActiveFilter } = useStore();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [results, setResults] = useState([]);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const filterRef = useRef(null);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }
    const lowerQ = query.toLowerCase();
    const filtered = gamesData.filter(g => 
      g.title.toLowerCase().includes(lowerQ) || 
      g.description.toLowerCase().includes(lowerQ)
    );
    setResults(filtered);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (id) => {
    setIsOpen(false);
    setQuery('');
    navigate(`/game/${id}`);
  };

  const filters = [
    { id: 'all', label: 'All Games' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'size', label: 'Below 200MB' },
    { id: 'rating', label: 'Most Rated' }
  ];

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="logo">
          <svg viewBox="0 0 40 40" width="40" height="40" className="play-icon">
            <defs>
              <linearGradient id="sGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#08f07e" />
                <stop offset="100%" stopColor="#005e32" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <path d="M26,8 C26,8 24,6 20,6 C15.5,6 12,9.5 12,14 C12,18.5 28,19.5 28,24 C28,28.5 24.5,32 20,32 C15,32 13,29 13,29" fill="none" stroke="url(#sGrad)" strokeWidth="4" strokeLinecap="round" filter="url(#glow)"/>
            <path d="M20,2 L20,6 M20,32 L20,36" stroke="#08f07e" strokeWidth="4" strokeLinecap="round" filter="url(#glow)"/>
          </svg>
          <span className="logo-text">Shadil's Store</span>
        </Link>
      </div>
      <div className="header-right">
        <div className="filter-container" ref={filterRef}>
          <button 
            className={`filter-btn ${activeFilter !== 'all' ? 'active' : ''}`}
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
            <span>{filters.find(f => f.id === activeFilter)?.label}</span>
          </button>
          
          {isFilterOpen && (
            <div className="filter-dropdown">
              {filters.map(f => (
                <div 
                  key={f.id} 
                  className={`filter-item ${activeFilter === f.id ? 'selected' : ''}`}
                  onClick={() => {
                    setActiveFilter(f.id);
                    setIsFilterOpen(false);
                    navigate('/'); // Go home to see results
                  }}
                >
                  {f.label}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="search-container" ref={searchRef}>
          <div className={`search-bar ${isOpen ? 'active' : ''}`}>
            <svg className="search-icon" focusable="false" width="24" height="24" viewBox="0 0 24 24" onClick={() => setIsOpen(true)}>
              <path fill="#a1a1aa" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
            </svg>
            <input 
              type="text" 
              placeholder="Search games..." 
              value={query}
              onChange={(e) => {setQuery(e.target.value); setIsOpen(true);}}
              onFocus={() => setIsOpen(true)}
            />
            {query && (
              <button className="clear-btn" onClick={() => setQuery('')}>✕</button>
            )}
          </div>
          {isOpen && results.length > 0 && (
            <div className="search-dropdown">
              {results.map(game => (
                <div key={game.id} className="search-result-item" onClick={() => handleSelect(game.id)}>
                  <img src={game.iconPath} alt={game.title} className="search-result-icon" />
                  <div className="search-result-info">
                    <div className="search-result-title">{game.title}</div>
                    <div className="search-result-publisher">{game.publisher}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {isOpen && query && results.length === 0 && (
            <div className="search-dropdown empty-dropdown">
              <div className="search-result-info" style={{padding: '16px'}}>No games found for "{query}"</div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
