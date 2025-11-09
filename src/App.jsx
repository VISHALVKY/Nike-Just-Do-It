import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';

export default function App() {
  const [cart, setCart] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState('home');
  const [isCheckoutProcessing, setIsCheckoutProcessing] = useState(false);

  const products = [
    {
      id: 'airflow',
      name: 'Nike Dunk Low GORE-TEX',
      price: 155,
      img: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/6be0a6bf-09ce-49a9-8bce-c61d0f17fd5b/NIKE+DUNK+LOW+GTX.png',
      badge: 'New',
      rating: 4.7
    },
    {
      id: 'urban',
      name: 'Air Jordan 1 Mid SE',
      price: 140,
      img: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/d6a97bf0-7678-4bee-b39d-9015a7632aad/AIR+JORDAN+1+MID+SE.png',
      badge: 'Trending',
      rating: 4.8
    },
    {
      id: 'velocity',
      name: 'Nike Vomero 18',
      price: 155,
      img: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/47bd2587-ff6d-49bc-8ea5-46b595230b54/NIKE+VOMERO+18.png',
      badge: 'Limited',
      rating: 4.6
    },
    {
      id: 'cloudstep',
      name: 'Air Jordan 4 RM',
      price: 155,
      img: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/9bf00ae7-70a1-479a-9981-1952fe49b63a/AIR+JORDAN+4+RM.png',
      badge: 'New',
      rating: 4.5
    },
    {
      id: 'streetflex',
      name: 'Air Jordan MVP 92',
      price: 145,
      img: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/f3a039bf-77dd-42aa-ba6f-68529d23aa3b/JORDAN+MVP+92.png',
      badge: 'Hot',
      rating: 4.4
    },
    {
      id: 'aerolite',
      name: 'Air Jordan 11 Retro',
      price: 235,
      img: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a6417867-ec3e-4679-a1da-b03cd6e39d3e/WMNS+AIR+JORDAN+11+RETRO.png',
      badge: 'Limited',
      rating: 4.7
    }
  ];

  // Load cart from memory on mount
  useEffect(() => {
    const savedCart = [];
    setCart(savedCart);
  }, []);

  // Update cart count
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      toast.success(`Added another ${product.name} to cart!`, {
        icon: '🛒',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      toast.success(`${product.name} added to cart!`, {
        icon: '✅',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
      setCart(prevCart => [...prevCart, { ...product, qty: 1 }]);
    }
    
    // Show cart on mobile
    if (window.innerWidth <= 800) {
      setIsCartOpen(true);
      setIsMobileMenuOpen(true);
    }
  };

  const updateQuantity = (index, delta) => {
    setCart(prevCart => {
      const newCart = [...prevCart];
      const item = newCart[index];
      newCart[index].qty += delta;
      
      if (newCart[index].qty <= 0) {
        toast.error(`${item.name} removed from cart`, {
          icon: '🗑️',
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
        newCart.splice(index, 1);
      } else if (delta > 0) {
        toast.success(`Quantity increased!`, {
          icon: '➕',
          duration: 2000,
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
      } else {
        toast.success(`Quantity decreased!`, {
          icon: '➖',
          duration: 2000,
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        });
      }
      
      return newCart;
    });
  };

  const removeFromCart = (index) => {
    const item = cart[index];
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
    toast.error(`${item.name} removed from cart`, {
      icon: '🗑️',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty!', {
        icon: '🛒',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
      return;
    }
    
    toast.loading('Processing your order...', {
      id: 'checkout',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
    
    setIsCheckoutProcessing(true);
    setIsCartOpen(false);
    setIsMobileMenuOpen(false);

    setTimeout(() => {
      toast.success('Order placed successfully!', {
        id: 'checkout',
        icon: '🎉',
        duration: 4000,
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
      
      setCart([]);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
          setIsCheckoutProcessing(false);
        }, 500);
      }, 3000);
    }, 1500);
  };

  const handleNavClick = (target) => {
    setActiveNavItem(target);
    
    switch (target) {
      case 'home':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'trending':
        document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'menu':
        setIsCartOpen(false);
        setIsMobileMenuOpen(true);
        break;
      case 'cart':
        setIsCartOpen(true);
        setIsMobileMenuOpen(true);
        break;
      case 'account':
        alert('Account feature would open here');
        break;
    }
  };

  const closeOverlay = () => {
    setIsMobileMenuOpen(false);
    setIsCartOpen(false);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    
    if (!valid) {
      toast.error('Please enter a valid email address', {
        icon: '⚠️',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
      return;
    }
    
    toast.loading('Subscribing...', {
      id: 'newsletter',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
    
    setTimeout(() => {
      toast.success('Successfully subscribed to newsletter!', {
        id: 'newsletter',
        icon: '📧',
        duration: 4000,
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
      e.target.reset();
    }, 900);
  };

  // Intersection Observer for reveals
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-4');
        }
      });
    }, { threshold: 0.18 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f8f8] text-[#111] font-['Inter'] overflow-x-hidden pb-0">
      {/* React Hot Toast */}
      <Toaster position="top-center" reverseOrder={false} />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-[100] bg-[rgba(248,248,248,0.95)] backdrop-blur-xl border-b border-[rgba(0,0,0,0.04)]">
        <div className="max-w-[1160px] mx-auto px-5 flex items-center justify-between md:justify-between py-3.5">
          <a href="#top" className="inline-flex items-center gap-2.5 font-bold justify-center md:justify-start flex-1 md:flex-none">
            <span className="w-9 h-9 rounded-[10px] bg-[#111] text-white grid place-items-center font-['Poppins']">N</span>
            <span className="font-['Poppins'] tracking-wide">Nike</span>
          </a>
          
          <nav className="hidden md:flex items-center gap-3.5">
            <ul className="flex gap-5.5 items-center list-none m-0 p-0">
              <li><a href="#trending" className="px-2.5 py-2 rounded-lg hover:bg-[rgba(0,0,0,0.04)] transition-colors">Trending</a></li>
              <li><a href="#highlights" className="px-2.5 py-2 rounded-lg hover:bg-[rgba(0,0,0,0.04)] transition-colors">Highlights</a></li>
              <li><a href="#testimonials" className="px-2.5 py-2 rounded-lg hover:bg-[rgba(0,0,0,0.04)] transition-colors">Reviews</a></li>
              <li><a href="#newsletter" className="inline-flex items-center justify-center bg-[#ff4d4f] text-white border-none cursor-pointer px-3.5 py-2 rounded-full font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all text-sm">Shop Now</a></li>
            </ul>
            <button 
              onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(true); }}
              className="relative ml-3 bg-transparent border border-[#eaeaea] rounded-full px-3 py-2 cursor-pointer text-lg shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-shadow"
            >
              🛒
              <span className="absolute -top-2 -right-1.5 bg-[#ff4d4f] text-white rounded-full px-1.5 py-0.5 text-xs font-bold shadow-[0_6px_16px_rgba(0,0,0,0.06)]">
                {cartCount}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#eaeaea] z-[100] py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <ul className="flex justify-around items-center list-none m-0 p-0">
          {[
            { target: 'home', icon: '🏠', label: 'Home' },
            { target: 'trending', icon: '🔥', label: 'Trending' },
            { target: 'menu', icon: '☰', label: 'Menu' },
            { target: 'cart', icon: '🛒', label: 'Cart', badge: cartCount },
            { target: 'account', icon: '👤', label: 'Account' }
          ].map(item => (
            <li 
              key={item.target}
              onClick={() => handleNavClick(item.target)}
              className={`flex flex-col items-center justify-center flex-1 py-2 cursor-pointer transition-all ${activeNavItem === item.target ? 'text-[#ff4d4f]' : ''} relative`}
            >
              <div className={`text-xl mb-1 transition-transform ${activeNavItem === item.target ? '-translate-y-0.5' : ''}`}>
                {item.icon}
              </div>
              <div className="text-[11px] font-medium">{item.label}</div>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-0.5 right-2 bg-[#ff4d4f] text-white rounded-full px-1.25 py-0.5 text-[10px] font-bold min-w-[16px] text-center">
                  {item.badge}
                </span>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[rgba(0,0,0,0.5)] z-[99] transition-opacity ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={closeOverlay}
      >
        {/* Menu Panel */}
        <div 
          className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] p-6 transition-transform z-[100] max-h-[80vh] overflow-y-auto ${isMobileMenuOpen && !isCartOpen ? 'translate-y-0' : 'translate-y-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#eaeaea]">
            <h2 className="text-xl font-bold font-['Poppins']">Menu</h2>
            <button onClick={closeOverlay} className="w-9 h-9 border-none rounded-full bg-[#f5f5f5] flex items-center justify-center cursor-pointer text-lg">✕</button>
          </div>
          <ul className="list-none m-0 p-0">
            {[
              { href: '#trending', icon: 'fa-fire', text: 'Trending' },
              { href: '#highlights', icon: 'fa-star', text: 'Highlights' },
              { href: '#testimonials', icon: 'fa-comment', text: 'Reviews' },
              { href: '#newsletter', icon: 'fa-shopping-bag', text: 'Shop Now' },
              { href: '#', icon: 'fa-gift', text: 'New Arrivals' },
              { href: '#', icon: 'fa-shipping-fast', text: 'Shipping Info' },
              { href: '#', icon: 'fa-question-circle', text: 'Support' },
              { href: '#', icon: 'fa-cog', text: 'Settings' }
            ].map((link, i) => (
              <li key={i}>
                <a href={link.href} onClick={closeOverlay} className="py-4 border-b border-[#eaeaea] last:border-b-0 font-medium flex items-center gap-3 hover:text-[#ff4d4f] transition-colors">
                  <i className={`fas ${link.icon} w-5 text-center`}></i> {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Cart Panel */}
        <div 
          className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] p-6 transition-transform z-[100] max-h-[85vh] overflow-y-auto ${isMobileMenuOpen && isCartOpen ? 'translate-y-0' : 'translate-y-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#eaeaea]">
            <h2 className="text-xl font-bold font-['Poppins']">Your Cart</h2>
            <button onClick={closeOverlay} className="w-9 h-9 border-none rounded-full bg-[#f5f5f5] flex items-center justify-center cursor-pointer text-lg">✕</button>
          </div>
          
          <ul className="list-none m-0 mb-6 p-0">
            {cart.length === 0 ? (
              <div className="text-center py-10 text-[#6b6b6b]">
                <div className="text-5xl mb-4 opacity-50">🛒</div>
                <div className="text-base mb-5">Your cart is empty</div>
                <button onClick={closeOverlay} className="inline-flex items-center justify-center bg-transparent text-[#111] border border-[#eaeaea] cursor-pointer px-4.5 py-3 rounded-full font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all">
                  Continue Shopping
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <li key={idx} className="flex items-center py-4 border-b border-[#eaeaea] last:border-b-0 gap-4">
                  <img src={item.img} alt={item.name} className="w-[70px] h-[70px] rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold mb-1 text-base">{item.name}</div>
                    <div className="text-[#6b6b6b] text-sm mb-2">${item.price}</div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-[#eaeaea] rounded-[20px] overflow-hidden">
                        <button onClick={() => updateQuantity(idx, -1)} className="w-8 h-8 border-none bg-[#f8f8f8] cursor-pointer flex items-center justify-center text-base">-</button>
                        <span className="w-8 text-center font-semibold">{item.qty}</span>
                        <button onClick={() => updateQuantity(idx, 1)} className="w-8 h-8 border-none bg-[#f8f8f8] cursor-pointer flex items-center justify-center text-base">+</button>
                      </div>
                      <button onClick={() => removeFromCart(idx)} className="bg-transparent border-none text-[#ff4d4f] cursor-pointer text-sm font-semibold px-3 py-2 rounded-md hover:bg-[rgba(255,77,79,0.1)] transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>

          <div className="border-t border-[#eaeaea] pt-5 flex flex-col gap-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total:</span>
              <span className="text-[#ff4d4f]">${cartTotal.toFixed(0)}</span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="w-full inline-flex items-center justify-center bg-[#ff4d4f] text-white border-none cursor-pointer p-4 rounded-full font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-0 pt-[60px]">
        {/* Hero Section */}
        <section id="hero" className="relative py-16 bg-[radial-gradient(1200px_600px_at_90%_-10%,rgba(255,77,79,0.2),transparent_60%),linear-gradient(180deg,#ffffff,#f6f6f6)]">
          <div className="max-w-[1160px] mx-auto px-5 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div>
              <h1 className="font-['Poppins'] text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight mb-3">Step Into The Trend</h1>
              <p className="text-lg text-[#6b6b6b] mb-4.5">Style meets performance. Lightweight builds, breathable materials, and all-day comfort engineered for the streets.</p>
              <div className="flex flex-wrap gap-3">
                <a href="#trending" className="inline-flex items-center justify-center bg-[#ff4d4f] text-white border-none cursor-pointer px-4.5 py-3 rounded-full font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all">
                  Shop New Arrivals
                </a>
                <a href="#highlights" className="inline-flex items-center justify-center bg-transparent text-[#111] border border-[#eaeaea] cursor-pointer px-4.5 py-3 rounded-full font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all">
                  Explore Collections
                </a>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/6be0a6bf-09ce-49a9-8bce-c61d0f17fd5b/NIKE+DUNK+LOW+GTX.png" 
                alt="Stylish sneaker floating with soft shadows"
                className="rounded-[14px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:-rotate-2"
              />
              <div className="absolute top-3 right-2.5 md:right-[-10px] bg-[#ff4d4f] text-white px-3.5 py-2.5 rounded-full font-bold shadow-[0_10px_30px_rgba(0,0,0,0.08)] md:rotate-6">
                Trending Now
              </div>
            </div>
          </div>
        </section>

        {/* Trending Section */}
        <section id="trending" className="py-16">
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="mb-5.5">
              <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-3">Trending Now</h2>
              <p className="text-[#6b6b6b]">Curated picks from what's hot this week.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <article key={product.id} className="reveal opacity-0 translate-y-4 transition-all duration-500 relative bg-white border border-[#eaeaea] rounded-[14px] p-3.5 shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all">
                  <div className="absolute top-2 left-2 z-[2] bg-[#ff4d4f] text-white px-2.5 py-1.5 rounded-full text-xs font-bold shadow-[0_6px_16px_rgba(0,0,0,0.06)]">
                    {product.badge}
                  </div>
                  <div className="relative overflow-hidden rounded-xl">
                    <img src={product.img} alt={product.name} className="aspect-[4/3] object-cover transition-transform duration-300 hover:scale-105 block w-full" />
                  </div>
                  <h3 className="mt-3 mb-1.5 text-lg font-['Poppins']">{product.name}</h3>
                  <div className="flex justify-between items-center text-[#6b6b6b]">
                    <span className="font-bold text-[#111]">${product.price}</span>
                    <span className="font-semibold">★ {product.rating}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full mt-2.5 inline-flex items-center justify-center bg-[#ff4d4f] text-white border-none cursor-pointer px-4.5 py-3 rounded-full font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all"
                  >
                    Add to Cart
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section id="highlights" className="py-16 bg-white">
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="mb-5.5">
              <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-3">Why Stride</h2>
              <p className="text-[#6b6b6b]">Thoughtful design for daily performance.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { icon: '💨', title: 'Breathable Mesh', desc: 'Engineered airflow keeps your feet cool with every step.' },
                { icon: '🧽', title: 'Responsive Cushion', desc: 'Premium foam midsole returns energy and softens impact.' },
                { icon: '🛡️', title: 'Durable Build', desc: 'High-wear zones reinforced for long-lasting performance.' },
                { icon: '🌱', title: 'Sustainable', desc: 'Materials sourced with the planet in mind.' }
              ].map((feature, i) => (
                <article key={i} className="reveal opacity-0 translate-y-4 transition-all duration-500 bg-white border border-[#eaeaea] rounded-[14px] p-4.5 shadow-[0_6px_16px_rgba(0,0,0,0.06)]">
                  <div className="text-3xl mb-1.5">{feature.icon}</div>
                  <h3 className="font-['Poppins'] text-lg mb-3">{feature.title}</h3>
                  <p className="text-[#6b6b6b]">{feature.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16">
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="mb-5.5">
              <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-3">Loved by Runners</h2>
              <p className="text-[#6b6b6b]">What our community says.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { text: '"Light, comfortable, and stylish. My go-to pair for daily runs."', name: 'Alex', img: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=256&auto=format&fit=crop', stars: 5 },
                { text: '"The cushioning is next-level. Feels like walking on clouds."', name: 'John', img: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&auto=format&fit=crop', stars: 4 },
                { text: '"Great build quality. Stylish enough for the office and gym."', name: 'Marco', img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=256&auto=format&fit=crop', stars: 5 }
              ].map((testimonial, i) => (
                <article key={i} className="reveal opacity-0 translate-y-4 transition-all duration-500 bg-white border border-[#eaeaea] rounded-[14px] p-4.5 shadow-[0_6px_16px_rgba(0,0,0,0.06)]">
                  <p className="mb-3.5">{testimonial.text}</p>
                  <div className="flex items-center gap-2.5">
                    <img src={testimonial.img} alt={`Avatar of ${testimonial.name}`} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <strong className="block">{testimonial.name}</strong>
                      <span className="text-[#ff4d4f] font-bold">{'★'.repeat(testimonial.stars)}{'☆'.repeat(5 - testimonial.stars)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section id="newsletter" className="py-16 bg-white">
          <div className="max-w-[1160px] mx-auto px-5">
            <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
              <div>
                <h2 className="font-['Poppins'] text-3xl md:text-4xl mb-3">Stay in the Loop</h2>
                <p className="text-[#6b6b6b]">Get drops, deals, and tips straight to your inbox.</p>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="grid grid-cols-[1fr_auto] gap-2.5 items-center">
                <label htmlFor="email" className="sr-only">Email address</label>
                <input 
                  id="email" 
                  name="email"
                  type="email" 
                  placeholder="Enter your email" 
                  required 
                  className="w-full px-3.5 py-3 rounded-full border border-[#eaeaea] text-base"
                />
                <button type="submit" className="inline-flex items-center justify-center bg-[#ff4d4f] text-white border-none cursor-pointer px-4.5 py-3 rounded-full font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#111] text-[#e6e6e6] pt-8.5 mt-5 w-full">
        <div className="max-w-[1160px] mx-auto px-5">
          <div className="flex flex-col md:flex-row items-start justify-between gap-5 mb-5">
            <div className="inline-flex items-center gap-2.5 font-bold">
              <span className="w-9 h-9 rounded-[10px] bg-white text-[#111] grid place-items-center font-['Poppins']">N</span>
              <span className="font-['Poppins']">Nike</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              <div>
                <h4 className="mt-0 mb-2.5 text-base text-white">Shop</h4>
                <ul className="list-none p-0 m-0 grid gap-2">
                  <li><a href="#trending" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-star"></i> New Arrivals</a></li>
                  <li><a href="#trending" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-fire"></i> Best Sellers</a></li>
                  <li><a href="#highlights" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-microchip"></i> Technology</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-gift"></i> Gift Cards</a></li>
                </ul>
              </div>
              <div>
                <h4 className="mt-0 mb-2.5 text-base text-white">Support</h4>
                <ul className="list-none p-0 m-0 grid gap-2">
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-question-circle"></i> Help Center</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-shipping-fast"></i> Shipping & Returns</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-shield-alt"></i> Warranty</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-ruler"></i> Size Guide</a></li>
                </ul>
              </div>
              <div>
                <h4 className="mt-0 mb-2.5 text-base text-white">Company</h4>
                <ul className="list-none p-0 m-0 grid gap-2">
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-info-circle"></i> About Us</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-briefcase"></i> Careers</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-leaf"></i> Sustainability</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-newspaper"></i> Press</a></li>
                </ul>
              </div>
              <div>
                <h4 className="mt-0 mb-2.5 text-base text-white">Contact</h4>
                <ul className="list-none p-0 m-0 grid gap-2">
                  <li><a href="mailto:support@nike.com" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-envelope"></i> support@nike.com</a></li>
                  <li><a href="tel:+1234567890" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-phone"></i> +1 (234) 567-890</a></li>
                  <li><a href="#" className="text-[#cfcfcf] text-sm hover:text-white transition-colors"><i className="fas fa-map-marker-alt"></i> Store Locator</a></li>
                </ul>
                <div className="mt-4">
                  <a href="#" className="text-xl mr-2.5 hover:text-white transition-colors" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                  <a href="#" className="text-xl mr-2.5 hover:text-white transition-colors" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                  <a href="#" className="text-xl mr-2.5 hover:text-white transition-colors" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                  <a href="#" className="text-xl mr-2.5 hover:text-white transition-colors" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1160px] mx-auto px-5 py-3.5 text-[#aaa] text-center border-t border-[rgba(255,255,255,0.1)] mt-5">
          <small>© {new Date().getFullYear()} Nike. All rights reserved. · <a href="#" className="hover:text-white transition-colors">Privacy</a> · <a href="#" className="hover:text-white transition-colors">Terms</a></small>
        </div>
      </footer>

      {/* Checkout Processing Popup */}
      <div className={`fixed inset-0 bg-[rgba(0,0,0,0.7)] flex items-center justify-center z-[1000] transition-opacity ${isCheckoutProcessing ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className={`bg-white rounded-[14px] p-7.5 text-center max-w-[400px] w-[90%] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform ${isCheckoutProcessing ? 'translate-y-0' : 'translate-y-5'}`}>
          <div className="text-5xl mb-5 text-[#ff4d4f]">🛒</div>
          <h3 className="mb-3.75 text-2xl font-['Poppins']">Processing Your Order</h3>
          <p className="mb-5 text-[#6b6b6b]">Checkout and payment are currently under maintenance.</p>
          <div className="inline-block w-10 h-10 border-4 border-[rgba(255,77,79,0.3)] rounded-full border-t-[#ff4d4f] animate-spin mb-5"></div>
          <p className="text-[#6b6b6b]">You will be redirected to the homepage shortly...</p>
        </div>
      </div>

      {/* Font Awesome CDN */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />

      <style jsx>{`
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
        
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}