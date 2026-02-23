import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAgroStore, type Product } from '../store/zustand';
import ReviewsSection from './ReviewsSection';
import StoreMapModal from './StoreMapModal';
import '../styles/ProductCard.css';
import { useLanguage } from '../contexts/LanguageContext_Fixed';

interface ProductCardProps {
  product: Product;
}
export const ProductCard: React.FC<ProductCardProps> = ({ product}) => {
  const { t } = useLanguage();
  const addToCart=useAgroStore((ind)=>ind.addToCart)
  const removeProduct = useAgroStore((state) => state.removeProduct);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  
  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleRemoveProduct = () => {
    removeProduct(product.id);
  };

  const handleStoreClick = () => {
    setIsMapModalOpen(true);
  };

  const handleCloseMapModal = () => {
    setIsMapModalOpen(false);
  };
  return (
    <motion.div 
      className="product-card"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        ease: [0.4, 0, 0.2, 1],
        delay: Math.random() * 0.3 
      }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
    >
      <motion.div 
        className="product-image-container"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      >
        {product.image && (
          <motion.img 
            className="product-image" 
            src={`../src/assets/${product.image}`} 
            alt={product.name}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </motion.div>
      <div className="product-info">
        <motion.h3 
          className="product-name"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {product.name}
        </motion.h3>
        <motion.p 
          className="product-description"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {product.description}
        </motion.p>
        <motion.p 
          className="product-farmer"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {t('marketplace.farmer')}: <strong>{product.farmer}</strong>
        </motion.p>
        <motion.p 
          className="product-region"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {t('marketplace.region')}: {product.region}
        </motion.p>
        <motion.div 
          className="store-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
        </motion.div>

        <motion.div 
          className="product-footer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="product-price">
            <span className="price-value">{product.price}</span>
            <span className='unit-label'>{product.unit}</span>
            <span className="price-currency">сом</span>
          </div>
          <div className="product-buttons">
            <motion.button
              className="add-to-cart-button"
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {t('marketplace.addToCart')}
            </motion.button>
            <motion.button
              className="remove-product-button"
              onClick={handleRemoveProduct}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {t('marketplace.removeFromCart')}
            </motion.button>
          </div>
        </motion.div>
      </div>
      <ReviewsSection productId={product.id} />
      
      {/* Модальное окно с картой */}
      <StoreMapModal 
        isOpen={isMapModalOpen} 
        onClose={handleCloseMapModal}
        storeName="🏪 Зеленый Мир"
        price={product.price}
      />
    </motion.div>
  );
};

export default ProductCard;
