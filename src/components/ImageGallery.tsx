import React from 'react';
import './ImageGallery.css';
import { ImageData } from '../types';

interface ImageGalleryProps {
  images: ImageData[];
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ko-KR').format(price);
};

const calculateDiscount = (original: number, current: number) => {
  return Math.round(((original - current) / original) * 100);
};

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  return (
    <div className="product-gallery">
      {images.map((image) => (
        <div key={image.id} className="product-card">
          <div className="product-image">
            <img 
              src={image.thumbnailUrl || image.url} 
              alt={image.title || `Product ${image.id}`}
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                console.error('이미지 로딩 실패:', {
                  originalSrc: target.src,
                  imageId: image.id,
                  imageTitle: image.title
                });
                target.src = 'https://picsum.photos/300/200?grayscale&blur=1';
              }}
              onLoad={(e) => {
                const target = e.target as HTMLImageElement;
                console.log('이미지 로딩 성공:', {
                  src: target.src,
                  imageId: image.id,
                  imageTitle: image.title
                });
              }}
            />
            {image.originalPrice && image.price && image.originalPrice > image.price && (
              <div className="discount-badge">
                -{calculateDiscount(image.originalPrice, image.price)}%
              </div>
            )}
            <button className="wishlist-btn">♡</button>
          </div>
          
          <div className="product-info">
            {image.category && (
              <span className={`product-category ${image.category === '업로드 상품' ? 'uploaded-category' : ''}`}>
                {image.category}
              </span>
            )}
            <h3 className="product-title">{image.title}</h3>
            
            <div className="product-pricing">
              {image.originalPrice && image.price && image.originalPrice > image.price && (
                <span className="original-price">₩{formatPrice(image.originalPrice)}</span>
              )}
              {image.price && (
                <span className="current-price">₩{formatPrice(image.price)}</span>
              )}
            </div>
            
            <div className="product-rating">
              <span className="stars">★★★★☆</span>
              <span className="rating-text">(4.2)</span>
            </div>
            
            <button className="add-to-cart-btn">장바구니 담기</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;
