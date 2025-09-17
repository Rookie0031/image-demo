import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleEnterShop = () => {
    navigate('/shop');
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <div className="event-badge">🎉 GRAND OPENING EVENT</div>
            <h1 className="hero-title">
              <span className="gradient-text">ShopHub</span>에서<br />
              특별한 쇼핑을 시작하세요
            </h1>
            <p className="hero-subtitle">
              프리미엄 상품들을 특별한 가격으로 만나보세요.<br />
              지금 가입하면 <strong>30% 할인 쿠폰</strong>을 드려요!
            </p>
            
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">10,000+</span>
                <span className="stat-label">만족한 고객</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">프리미엄 상품</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">고객 지원</span>
              </div>
            </div>
            
            <div className="hero-actions">
              <button className="cta-button primary" onClick={handleEnterShop}>
                🛍️ 쇼핑 시작하기
                <span className="button-shine"></span>
              </button>
              <button className="cta-button secondary">
                📱 앱 다운로드
              </button>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="floating-card card-1">
              <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop&auto=format&q=80" alt="헤드폰" />
              <div className="card-info">
                <span className="card-price">₩129,000</span>
                <span className="card-discount">-19%</span>
              </div>
            </div>
            
            <div className="floating-card card-2">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop&auto=format&q=80" alt="스마트워치" />
              <div className="card-info">
                <span className="card-price">₩299,000</span>
                <span className="card-discount">-14%</span>
              </div>
            </div>
            
            <div className="floating-card card-3">
              <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=150&h=150&fit=crop&auto=format&q=80" alt="백팩" />
              <div className="card-info">
                <span className="card-price">₩89,000</span>
                <span className="card-discount">-25%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">왜 ShopHub를 선택해야 할까요?</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>무료 배송</h3>
              <p>5만원 이상 구매 시 전국 무료배송</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>안전한 결제</h3>
              <p>SSL 암호화로 안전한 결제 시스템</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>빠른 배송</h3>
              <p>주문 후 24시간 내 발송</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💎</div>
              <h3>프리미엄 품질</h3>
              <p>엄선된 고품질 상품만 판매</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>지금 시작하고 특별 혜택을 받으세요!</h2>
            <p>첫 구매 시 30% 할인 + 무료배송 + 적립금 5,000원</p>
            <div className="countdown">
              <span className="countdown-item">
                <span className="countdown-number">23</span>
                <span className="countdown-label">시간</span>
              </span>
              <span className="countdown-item">
                <span className="countdown-number">45</span>
                <span className="countdown-label">분</span>
              </span>
              <span className="countdown-item">
                <span className="countdown-number">12</span>
                <span className="countdown-label">초</span>
              </span>
            </div>
            <button className="cta-button-large" onClick={handleEnterShop}>
              🎯 지금 쇼핑하러 가기
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
