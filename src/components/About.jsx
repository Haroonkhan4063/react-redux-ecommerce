import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <h1 className="brand-title">Haroon<span>Store</span></h1>
        <div className="nav-actions">
          <Link to="/" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500' }}>Shop</Link>
          <Link to="/about" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500' }}>About</Link>
          <Link to="/contact" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500' }}>Contact</Link>
        </div>
      </nav>

      <main className="main-content" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 className="section-title">About <span>Us</span></h2>
        
        <img 
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Developer Workspace" 
          style={{ width: '100%', borderRadius: '16px', marginBottom: '30px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}
        />
        
        <p style={{ fontSize: '1.2rem', color: '#cbd5e1', lineHeight: '1.8' }}>
          Welcome to HaroonStore. This platform is a demonstration of advanced frontend development, 
          built to showcase seamless global state management using React Context API and Redux Toolkit. 
          Our goal is to provide a highly responsive, modern, and lightning-fast e-commerce experience.
        </p>
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} React Masterclass Project.</p>
        <p>Created By <span>HAROON KHAN</span></p>
      </footer>
    </div>
  );
}

export default About;