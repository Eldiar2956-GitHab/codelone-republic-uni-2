import React, { useState } from 'react';
import { useAgroStore} from '../store/zustand';
import '../styles/Header.css';
import car from '../src/assets/cart4.svg'
import searth from '../src/assets/search.svg'
import greenIcon from '../src/assets/leaf-fill.svg'

export const Header: React.FC = () => {
  const { setShowCart, cartItems } = useAgroStore();
  // const [searchQuery, setSearchQuery] = useState('');
  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <span className="logo-icon"><img id='imgLogo' alt="icon" src={greenIcon}/></span>
          <h1>AgroShop</h1>
        </div>

        {/* <div className="header-search">
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={searchQuery}
            onChange={(e)=>setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon"><img alt='searth' src={searth}/></span>
        </div> */}
        <button
          className="header-cart-button"
          onClick={() => setShowCart(true)}
        >
          <span className="cart-icon"><img alt='cat' src={car}/></span>
          {cartItemsCount > 0 && (
            <span className="cart-badge">{cartItemsCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
