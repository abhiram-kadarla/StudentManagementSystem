import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <div className="navbar__icon">🎓</div>
        <span className="navbar__name">Student MS</span>
      </div>
      <span className="navbar__tag">Academic Management Platform</span>
    </nav>
  );
}

export default Navbar;