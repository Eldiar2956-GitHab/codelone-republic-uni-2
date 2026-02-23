import React, { useState } from 'react';
import { useAgroStore, type Review } from '../store/zustand';
import '../styles/ReviewsSection.css';
import { useLanguage } from '../contexts/LanguageContext_Fixed';

interface ReviewsSectionProps {
  productId: string;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ productId }) => {
  const { t } = useLanguage();
  const { reviews, addReview, deleteReview } = useAgroStore();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);

  const productReviews = reviews.filter((r) => r.productId === productId);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!author.trim() || !text.trim()) {
      alert(t('reviews.fillAllFields'));
      return;
    }

    const newReview: Review = {
      id: Date.now().toString(),
      productId,
      author,
      text,
      rating,
      date: new Date().toLocaleDateString('ru-RU'),
    };

    addReview(newReview);
    setAuthor('');
    setText('');
    setRating(5);
    setShowReviewForm(false);
  };

  return (
    <div className="reviews-section">
      <div className="reviews-header">
        <h3>{t('reviews.title')} ({productReviews.length})</h3>
        <button
          className="add-review-button"
          onClick={() => setShowReviewForm(!showReviewForm)}
        >
          {showReviewForm ? t('reviews.cancel') : t('reviews.add')}
        </button>
      </div>

      {showReviewForm && (
        <form className="review-form" onSubmit={handleSubmitReview}>
          <input
            type="text"
            placeholder={t('reviews.namePlaceholder')}
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="review-input"
          />

          <div className="review-rating">
            <label htmlFor="rating-select">{t('reviews.ratingLabel')}</label>
            <select
              id="rating-select"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="rating-select"
              title={t('reviews.ratingTitle')}
            >
              <option value={1}>{t('reviews.rating1')}</option>
              <option value={2}>{t('reviews.rating2')}</option>
              <option value={3}>{t('reviews.rating3')}</option>
              <option value={4}>{t('reviews.rating4')}</option>
              <option value={5}>{t('reviews.rating5')}</option>
            </select>
          </div>

          <textarea
            placeholder={t('reviews.reviewPlaceholder')}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="review-textarea"
            rows={4}
          />

          <button type="submit" className="submit-review-button">
            {t('reviews.submitButton')}
          </button>
        </form>
      )}

      <div className="reviews-list">
        {productReviews.length === 0 ? (
          <p className="no-reviews">{t('reviews.none')}</p>
        ) : (
          productReviews.map((review) => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <strong>{review.author}</strong>
                <span className="review-rating">
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </span>
                <span className="review-date">{review.date}</span>
              </div>
              <p className="review-text">{review.text}</p>
              <button
                className="delete-review-button"
                onClick={() => deleteReview(review.id)}
              >
                Удалить
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewsSection;
