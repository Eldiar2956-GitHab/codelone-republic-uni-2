import React from 'react';
import { useAgroStore } from '../store/zustand';
import '../styles/RulesModal.css';
import { useLanguage } from '../contexts/LanguageContext_Fixed';

export const RulesModal: React.FC = () => {
  const { t } = useLanguage();
  const { rulesAccepted, acceptRules } = useAgroStore();

  if (rulesAccepted) return null;

  return (
    <div className="rules-modal-overlay">
      <div className="rules-modal-content">
        <h1 className="rules-modal-title">{t('rules.title')}</h1>
        <div className="rules-modal-body">
          <h2>{t('rules.subtitle')}</h2>
          <ul>
            <li>
              {t('rules.directSales')}
            </li>
            <li>
              {t('rules.ethics')}
            </li>
            <li>
              {t('rules.quality')}
            </li>
            <li>
              {t('rules.payment')}
            </li>
            <li>
              {t('rules.reviews')}
            </li>
            <li>
              {t('rules.support')}
            </li>
          </ul>
        </div>
        <button className="rules-modal-button" onClick={acceptRules}>
          {t('rules.agreeButton')}
        </button>
      </div>
    </div>
  );
};

export default RulesModal;
