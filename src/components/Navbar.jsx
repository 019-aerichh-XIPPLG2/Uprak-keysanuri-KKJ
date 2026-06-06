import React, { useRef } from 'react';

const Navbar = ({ searchQuery, onSearch, totalUsers, followCount }) => {
  const inputRef = useRef(null);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <span className="navbar-logo">
          Connect<span>Hub</span>
        </span>

        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            placeholder="Cari pengguna..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="Cari pengguna"
          />
        </div>

        <div className="navbar-stats">
          <span>{totalUsers} pengguna</span>
          {followCount > 0 && (
            <span className="stat-badge">+{followCount} diikuti</span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
