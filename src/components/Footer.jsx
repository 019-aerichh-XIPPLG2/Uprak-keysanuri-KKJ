import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-brand">ConnectHub</span>

        <span className="footer-text">
          © {year} · Data dari{' '}
          <a
            href="https://jsonplaceholder.typicode.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}
          >
            JSONPlaceholder
          </a>
        </span>

        <div className="footer-links">
          <a href="#!" className="footer-link">Tentang</a>
          <a href="#!" className="footer-link">Privasi</a>
          <a href="#!" className="footer-link">Bantuan</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
