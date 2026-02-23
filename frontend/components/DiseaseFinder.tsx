import agroData  from '../src/data/agroDiseases.json'
import geo from '../src/assets/geo-alt-fill.svg'
import { motion } from 'framer-motion'
import '../styles/DiseaseFinder.css'

export const  DiseaseFinder=({detectedDisease }:{detectedDisease:string})=>{
      if (!detectedDisease || detectedDisease === "null") return null;
  const result = agroData.find(item => 
    item.disease.toLowerCase().includes(detectedDisease.toLowerCase())
  );

  if (!result) return (
    <motion.div 
      className="not-found"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      Рекомендации по препаратам в базе КР не найдены
    </motion.div>
  );
    return(
    <motion.div 
      className="medicine-card"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(34, 197, 94, 0.15)" }}
    >
        <motion.h3
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          🌿 Препарат: {result.treatment}
        </motion.h3>
  
  <motion.div 
    className="recipe-box"
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.5, duration: 0.5 }}
  >
    <p><strong>📏 Пропорции:</strong> {result.dosage}</p>
    <p><strong>📋 Инструкция:</strong> {result.application}</p>
  </motion.div>

  <motion.h4
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6, duration: 0.5 }}
  >
    <img alt='geo' src={geo}/> 🛒 Где купить:
  </motion.h4>
  <motion.div 
    className="stores-container"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.7, duration: 0.5 }}
  >
    {result.stores.map((store, i) => (
      <motion.div 
        key={i} 
        className="store-badge"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
      <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{store.name}</span>
      <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>~ {result.price} сом</span>
    </div>

    <hr style={{ opacity: 0.1, marginBottom: '10px' }} />

    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', opacity: 0.7, marginBottom: '8px' }}>
      Адреса в Бишкеке:
    </h4>
    <div className="store-addresses" style={{ fontSize: '0.9rem', color: 'inherit' }}>
      <div className="address-item" style={{ marginBottom: '6px', display: 'flex', alignItems: 'start' }}>
        <span style={{ marginRight: '8px' }}>📍</span>
        <span>{store.info1}</span>
      </div>
      <hr/>
        <div className="address-item" style={{ display: 'flex', alignItems: 'start' }}>
          <span style={{ marginRight: '8px' }}>📍</span>
          <span>{store.info2}</span>
        </div>
      </div>
      </motion.div>
    ))}
  </motion.div>
</motion.div>

    )
}