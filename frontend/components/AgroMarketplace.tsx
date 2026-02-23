import React, { useEffect } from 'react';
import { useAgroStore } from '../store/zustand';
import Header from './Header';
import RulesModal from './RulesModal';
import ProductCard from './ProductCard';
import {Cart} from './Cart';
import '../styles/AgroMarketplace.css';
import Product_Agro from './Product_Agro';
import phone from '../src/assets/telephone-fill.svg'
import location from '../src/assets/geo-alt-fill.svg'
import gmail from '../src/assets/envelope-at-fill.svg'
import { getLocalizedProducts } from '../src/utils/multilangProducts';
import wathsap from '../src/assets/whatsapp.svg'
import telegram from '../src/assets/telegram.svg'
import GitHab from '../src/assets/github.svg'
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext_Fixed';

export const AgroMarketplace: React.FC = () => {
  const { t, language } = useLanguage();
  const { products, setProducts } = useAgroStore();
  
  // Load localized products
  useEffect(() => {
    if (products.length === 0) {
      const localizedProducts = getLocalizedProducts(language);
      setProducts(localizedProducts);
    }
  }, [products.length, setProducts]);

  // Update products when language changes
  useEffect(() => {
    const localizedProducts = getLocalizedProducts(language);
    setProducts(localizedProducts);
  }, [language]);

  return (
    <div className="agro-marketplace">
      <RulesModal />
      <Header />
      <main className="marketplace-main">
        <motion.section 
          className="hero-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-content">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {t('marketplace.hero')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {t('marketplace.subtitle')}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Product_Agro />
            </motion.div>
          </div>
        </motion.section>
        
        <motion.section 
          className="products-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            {t('marketplace.ourProducts')}
          </motion.h2>
          <div className="products-grid">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </motion.section>
         
        <motion.footer 
          className="marketplace-footer"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <div className="footer-content">
            <div className="footer-column">
              <h4>{t('marketplace.aboutUs')}</h4>
              <p>{t('marketplace.aboutText')}</p>
            </div>
            <div className="footer-column">
              <h4>{t('marketplace.contacts')}</h4>
              <p><img alt='Gmail' src={gmail}/> bactiaroveldiar@gmail.com</p>
              <p><img alt='phone' src={phone}/> +996(505)448114</p>
              <p><img alt='location' src={location}/> {t('marketplace.location')}</p>
            </div>
             <div className="footer-column">
              <h4>{t('marketplace.followUs')}</h4>
              <div className="social-links">
                <p><img alt="WhatsApp" src={wathsap}/><a href="https://wa.me/996505448114">WhatsApp</a></p>
                <p><img alt='Telegram' src={telegram}/><a href="https://t.me/Edo08oo">Telegram</a></p>
                <p><img alt='GitHab' src={GitHab}/><a href="https://github.com/Eldiar2956-GitHab">GitHab</a></p>
              </div>
              </div>
            </div>
          <div className="footer-bottom">
            <p>&copy; {t('marketplace.footer')}</p>
          </div>
        </motion.footer>
      </main>
      <Cart />
    </div>
  );
};

export default AgroMarketplace;
