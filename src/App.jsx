import React, { useState, useEffect, useRef } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import UserCard from './components/UserCard';
import Footer from './components/Footer';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const AppContent = () => {
  const [users, setUsers]               = useState([]);
  const [filtered, setFiltered]         = useState([]);
  const [searchQuery, setSearchQuery]   = useState('');
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const originalUsersRef = useRef([]);

  
  const { followedUsers } = useAppContext();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        originalUsersRef.current = data;
        setUsers(data);
        setFiltered(data);
      } catch (err) {
        setError('Gagal memuat data. Cek koneksi internet kamu.');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); 
  useEffect(() => {
    let result = originalUsersRef.current;

   
    if (activeFilter === 'following') {
      result = result.filter(u => followedUsers.has(u.id));
    }

   
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        u =>
          u.name.toLowerCase().includes(q) ||
          u.username.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    }

    setFiltered(result);
  }, [searchQuery, activeFilter, followedUsers]);

  return (
    <div className="app-wrapper">
     
      <Navbar
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        totalUsers={filtered.length}
        followCount={followedUsers.size}
      />

     
      <main className="main-content">
        
        <div className="page-header">
          <h1>
            Temukan <span className="highlight">Teman Baru</span>
          </h1>
          <p>Ikuti, suka, dan jelajahi profil pengguna ConnectHub.</p>
        </div>

        
        <div className="filter-tabs">
          <button
            className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            Semua Pengguna
          </button>
          <button
            className={`filter-tab ${activeFilter === 'following' ? 'active' : ''}`}
            onClick={() => setActiveFilter('following')}
          >
            Mengikuti ({followedUsers.size})
          </button>
        </div>

        
        {error && (
          <div className="error-banner" role="alert">
            ⚠️ {error}
          </div>
        )}

       
        {loading ? (
          <div className="loading-wrapper">
            <div className="spinner" aria-label="Memuat data..." />
            <span className="loading-text">Memuat pengguna…</span>
          </div>
        ) : (
          <div className="user-grid">
            {filtered.length > 0 ? (
              filtered.map((user, index) => (
                <UserCard key={user.id} user={user} index={index} />
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <p>
                  {activeFilter === 'following'
                    ? 'Kamu belum mengikuti siapapun.'
                    : `Tidak ada pengguna dengan nama "${searchQuery}".`}
                </p>
              </div>
            )}
          </div>
        )}
      </main>

     
      <Footer />
    </div>
  );
};


const App = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;
