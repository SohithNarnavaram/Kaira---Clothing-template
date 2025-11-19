import React, { useState, useEffect, useRef } from 'react';

interface SearchPopupProps {
  isVisible: boolean;
  onClose: () => void;
}

const SearchPopup: React.FC<SearchPopupProps> = ({ isVisible, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isVisible && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 350);
    }
  }, [isVisible]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isVisible) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isVisible, onClose]);

  const categories = ['Jackets', 'T-shirts', 'Handbags', 'Accessories', 'Cosmetics', 'Dresses', 'Jumpsuits'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search
    console.log('Search:', searchQuery);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className={`search-popup ${isVisible ? 'is-visible' : ''}`}
      onClick={handleClick}
    >
      <div className="search-popup-container">
        <form role="search" method="get" className="form-group" onSubmit={handleSubmit}>
          <input
            type="search"
            id="search-form"
            ref={searchInputRef}
            className="form-control border-0 border-b w-full text-2xl h-[60px] px-6"
            placeholder="Type and press enter"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            name="s"
          />
          <button
            type="submit"
            className="search-submit border-0 absolute bg-white"
            style={{ top: '15px', right: '15px' }}
          >
            <svg className="search" width="24" height="24">
              <use xlinkHref="#search"></use>
            </svg>
          </button>
        </form>

        <h5 className="cat-list-title mt-10 mb-2.5 text-[0.6em] font-normal uppercase tracking-[0.1em]">
          Browse Categories
        </h5>

        <ul className="cat-list m-0 list-none">
          {categories.map((cat, index) => (
            <li key={index} className="cat-list-item inline-block mb-0 tracking-[0.015em] text-2xl">
              <a href="#" title={cat} className="relative">
                {cat}
              </a>
              {index < categories.length - 1 && (
                <span className="px-1.5 leading-none text-black/50 align-text-top">/</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SearchPopup;

