import { useEffect, useState, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import { addToCart, removeFromCart } from '../store/cartSlice';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function Shop() {
  const dispatch = useDispatch();
  const { data: products, status } = useSelector((state) => state.products);
  const cart = useSelector((state) => state.cart);
  const { user, isLoggedIn, login, logout } = useContext(AuthContext);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (usernameInput.trim() !== '') {
      login(usernameInput);
      setUsernameInput('');
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <h1 className="brand-title">Haroon<span>Store</span></h1>
        <div className="nav-actions">
          <Link to="/" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500' }}>Shop</Link>
          <Link to="/about" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500' }}>About</Link>
          <Link to="/contact" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500' }}>Contact</Link>
          <div className="cart-badge" onClick={() => setIsCartOpen(!isCartOpen)} style={{ cursor: 'pointer' }}>
            🛒 Cart: {cart.length}
          </div>
          {isLoggedIn && (
            <button className="btn-auth logout" onClick={logout}>Log Out</button>
          )}
        </div>
      </nav>

      {isCartOpen && isLoggedIn && (
        <div className="cart-modal">
          <h3>Your Shopping Cart</h3>
          {cart.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>Your cart is empty.</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <span>{item.title.substring(0, 15)}...</span>
                <button className="btn-remove" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
              </div>
            ))
          )}
        </div>
      )}

      <main className="main-content">
        {isLoggedIn ? (
          <div>
            <h2 className="section-title">Welcome back, <span>{user}</span>!</h2>
            <div className="product-grid">
              {status === 'loading' && <p style={{ fontSize: '1.2rem', color: '#6366f1' }}>Loading Premium Products...</p>}
              {status === 'success' && products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                    <img className="product-image" src={product.image} alt={product.title} />
                  </div>
                  {/* Naam ab pura show hoga, dot dot nahi aayenge */}
                  <div className="product-title">{product.title}</div>
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <button className="btn-add" onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="login-prompt">
            <h2>Welcome to Haroon<span>Store</span></h2>
            <p>Please log in to explore our premium collection.</p>
            <form className="login-form" onSubmit={handleLogin}>
              <input type="text" className="login-input" placeholder="Enter your name..." value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} required />
              <button type="submit" className="btn-auth login">Enter Store</button>
            </form>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} React Masterclass Project.</p>
        <p>Created By <span>HAROON KHAN</span></p>
      </footer>
    </div>
  );
}

export default Shop;