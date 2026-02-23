import React from 'react';
import { useAgroStore } from '../store/zustand';
import { useState } from 'react';
import trash from '../src/assets/trash.svg'
import { useLanguage } from '../contexts/LanguageContext_Fixed';
import '../styles/Cart.css';


export const Cart: React.FC = () => {
  const { showCart, setShowCart, cartItems, removeFromCart, updateCartQuantity, clearCart, getCartTotal } = useAgroStore();
  const { t } = useLanguage();
  const [isOrdered, setIsOrder] = useState<boolean>(false);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    const finalTotal = getCartTotal(); 
    
    clearCart();
    setIsOrder(true);
  };

  const closeCart = () => {
    setShowCart(false);
    setTimeout(() => setIsOrder(false), 300);
  };

  return (
    <>
      {showCart && (
        <div className="cart-overlay show" onClick={closeCart} />
      )}
      
      <div className={`cart-panel ${showCart ? 'show' : ''}`}>
        <div className="cart-header">
          <h2>{isOrdered ? t('cart.orderAccepted') : t('cart.title')}</h2>
          <button className="cart-close-button" onClick={closeCart}>✕</button>
        </div>

        <div className="cart-content">
          {isOrdered ? (
            <div className="success-box" style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div data-aos="zoom-in" style={{ fontSize: '50px' }}>✅</div>
              <h2 data-aos="fade-up" data-aos-delay="200">{t('cart.thankYou')}</h2>
              <p data-aos="fade-up" data-aos-delay="400" style={{ whiteSpace: 'pre-line', marginTop: '20px' }}>
                {t('cart.testingMessage')}
              </p>
              <button 
                className="checkout-button" 
                style={{ marginTop: '30px' }}
                onClick={closeCart}
              >
                {t('cart.continueShopping')}
              </button>
            </div>
          ) : (
            <>
              {cartItems.length === 0 ? (
                <p className="empty-cart">{t('cart.empty')}</p>
              ) : (
                <div className="cart-items">
                  {cartItems.map((item, index) => (
                    <div 
                      key={item.product.id} 
                      className="cart-item"
                      data-aos="fade-left"
                      data-aos-delay={index * 50} 
                    >
                      <div className="cart-item-image">
                        <img src={`../src/assets/${item?.product?.image}`} alt={item?.product?.name}/>
                      </div>
                      <div className="cart-item-info">
                        <h4>{item.product.name}</h4>
                        <p className="cart-item-price">{item.product.price} сом × {item.quantity}</p>
                        <p className="cart-item-total">
                          Сумма: <strong>{item.product.price * item.quantity} сом</strong>
                          </p>
                      </div>
                      <div className="cart-item-controls">
                         <button    className="quantity-button" onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}>−</button>
                         <span>{item.quantity}</span>
                         <button  className="quantity-button" onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}>+</button>
                         <button  className="delete-button" onClick={() => removeFromCart(item.product.id)}><img alt='Musor' src={trash}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
        {cartItems.length > 0 && !isOrdered && (
          <div className="cart-footer" data-aos="fade-up">
            <div className="cart-total">
              <span>{t('cart.total')}:</span>
              <span className="total-amount">{getCartTotal()} сом</span>
            </div>
            <button className="checkout-button" onClick={handleCheckout}>
              {t('cart.checkoutButton')}
            </button>
            <button className="clear-cart-button" onClick={clearCart}>
              {t('cart.clearButton')}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

