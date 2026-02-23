// import React from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useLanguage } from '../../contexts/LanguageContext_Fixed';
// import '../../styles/LanguageSelector.css';

// const LanguageSelector: React.FC = () => {
//   const { language, setLanguage, t } = useLanguage();
//   const [showOptions, setShowOptions] = React.useState(false);

//   const languages = [
//     { code: 'ru' as const, name: t('language.russian'), flag: '🇷🇺' },
//     { code: 'ky' as const, name: t('language.kyrgyz'), flag: '🇰🇬' }
//   ];
  
//   const currentLanguage = languages.find(lang => lang.code === language);

//   return (
//     <motion.div
//       className="language-selector"
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3 }}
//     >
//       <motion.button
//         className="current-language-button"
//         onClick={() => setShowOptions(!showOptions)}
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//         transition={{ duration: 0.2 }}
//       >
//         <span className="language-flag">{currentLanguage?.flag}</span>
//         <span className="language-code">{currentLanguage?.code.toUpperCase()}</span>
//       </motion.button>
      
//       <AnimatePresence>
//         {showOptions && (
//           <motion.div
//             className="language-dropdown"
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//             transition={{ duration: 0.2 }}
//           >
//             {languages.map((lang) => (
//               <motion.button
//                 key={lang.code}
//                 className={`language-option ${language === lang.code ? 'active' : ''}`}
//                 onClick={() => {
//                   setLanguage(lang.code);
//                   setShowOptions(false);
//                 }}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 transition={{ duration: 0.2 }}
//                 >
//                 <span className="language-flag">{lang.flag}</span>
//                 <span className="language-name">{lang.name}</span>
//                 {language === lang.code && (
//                   <motion.span
//                     className="language-check"
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     transition={{ duration: 0.2 }}
//                   >
//                     ✓
//                   </motion.span>
//                 )}
//               </motion.button>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// };

// export default LanguageSelector;



import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext_Fixed';
import '../../styles/LanguageSelector.css';

const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    const nextLanguage = language === 'ru' ? 'ky' : 'ru';
    setLanguage(nextLanguage);
  };

  const currentLanguageData = {
    ru: { flag: '🇷🇺', label: 'RU' },
    ky: { flag: '🇰🇬', label: 'KY' }
  };

  const { flag } = currentLanguageData[language as 'ru' | 'ky'];

  return (
    <motion.div
      className="language-selector-wrapper"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <motion.button
        className="language-toggle-button"
        onClick={toggleLanguage}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span className="language-flag">{flag}</span>
      </motion.button>
    </motion.div>
  );
};

export default LanguageSelector;