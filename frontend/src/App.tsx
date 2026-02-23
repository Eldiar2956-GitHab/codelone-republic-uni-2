import './App.css'
import React  from 'react'
import ChatBot from '../components/ul/ChatBot'
import AgroScanner from '../components/ul/AgroScanner'
import Weather from '../components/Api_Count/API_Wizard'
import {BrowserRouter ,Link, Routes, Route} from 'react-router-dom'
import AgroMarketplace from '../components/AgroMarketplace'
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { motion } from 'framer-motion'
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext_Fixed'
import LanguageSelector from '../components/ui/LanguageSelector'

export type DayForecast = {
  date: string;
  weatherStatus: string;
  max: number;
  min: number;
  precip: number;
  windSpeed: number;
};
function AppContent() {
  const { t } = useLanguage();
  const [forecast, setForecast] = React.useState<DayForecast[]>([]);
  
  useEffect(() => {
    AOS.init({
      duration: 800,         
      easing: 'ease-in-out',
      once: true,         
      offset: 50,      
    });
  }, []);
  
  const pageVariants = {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 10 }
  };

  return (
    <div className="app-container">
      <BrowserRouter>
        <motion.nav 
          className="app-nav"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            className="nav-brand"
            whileHover={{ scale: 1.05, color: '#2ecc71' }}
            whileTap={{ scale: 0.95 }}
          >
          {t('nav.brand')}.kg
          </motion.div>

          <div className="nav-links">
            {[
              { to: "/", label: t('nav.marketplace') },
              { to: "/weather", label: t('nav.weather') },
              { to: "/chatbot", label: t('nav.chatbot') },
              { to: "/agroscanner", label: t('nav.agroscanner') }
            ].map((link, idx) => (
              <motion.div 
                key={link.to}
                whileHover={{ y: -2, scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx + 0.3 }}
              >
                <Link to={link.to} className="nav-link">{link.label}</Link>
              </motion.div>
            ))}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <LanguageSelector />
            </motion.div>
          </div>
        </motion.nav>
      
        <motion.main 
          className="app-main"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: "anticipate" }}
        >
          <Routes>
            <Route path="/" element={<AgroMarketplace />} />
            <Route path="/chatbot" element={<ChatBot />} />
            <Route path="/agroscanner" element={<AgroScanner forecast={forecast} />} />
            <Route path="/weather" element={<Weather onForecastLoad={setForecast} />} />
          </Routes>
        </motion.main>
      </BrowserRouter>
    </div>
  );
}
function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App
