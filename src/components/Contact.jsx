import { Link } from 'react-router-dom';

function Contact() {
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

      <main className="main-content" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="section-title">Get in <span>Touch</span></h2>
        
        <div style={{ backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', border: '1px solid #334155' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input type="text" placeholder="Your Name" className="login-input" style={{ width: '100%', boxSizing: 'border-box' }} required />
            <input type="email" placeholder="Your Email" className="login-input" style={{ width: '100%', boxSizing: 'border-box' }} required />
            <textarea placeholder="Your Message" className="login-input" style={{ width: '100%', minHeight: '120px', boxSizing: 'border-box', fontFamily: 'inherit' }} required></textarea>
            <button type="submit" className="btn-auth login" style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}>Send Message</button>
          </form>
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} React Masterclass Project.</p>
        <p>Created By <span>MUHAMMAD HAROON KHAN</span></p>
      </footer>
    </div>
  );
}

export default Contact;