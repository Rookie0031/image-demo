import React, { useState, useEffect } from 'react';
import './ShopPage.css';
import ImageGallery from './ImageGallery';
import UploadButton from './UploadButton';
import { fetchPublicImages } from '../services/imageService';
import { uploadToS3 } from '../services/s3Service';
import { ImageData } from '../types';

const ShopPage: React.FC = () => {
  const [images, setImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    try {
      setLoading(true);
      const publicImages = await fetchPublicImages();
      setImages(publicImages);
    } catch (error) {
      console.error('이미지 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    try {
      setUploading(true);
      const uploadedImageUrl = await uploadToS3(file);
      
      // 업로드된 이미지를 기존 컬렉션에 추가
      const newImage: ImageData = {
        id: Date.now().toString(),
        url: uploadedImageUrl,
        title: file.name,
        thumbnailUrl: uploadedImageUrl,
        price: Math.floor(Math.random() * 200000) + 50000, // 랜덤 가격
        category: '신상품'
      };
      
      setImages(prevImages => [newImage, ...prevImages]);
      alert('상품이 성공적으로 등록되었습니다!');
    } catch (error) {
      console.error('상품 등록 실패:', error);
      alert('상품 등록에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="shop-page">
      <header className="shop-header">
        <div className="header-left">
          <h1>🛍️ ShopHub</h1>
          <nav className="nav-menu">
            <span className="nav-item active">전체상품</span>
            <span className="nav-item">베스트</span>
            <span className="nav-item">신상품</span>
          </nav>
        </div>
        <div className="header-right">
          <div className="search-box">
            <input type="text" placeholder="상품을 검색하세요..." />
            <button>🔍</button>
          </div>
          <div className="header-actions">
            <button className="cart-btn">🛒 <span className="cart-count">0</span></button>
            <UploadButton 
              onUpload={handleImageUpload} 
              uploading={uploading}
            />
          </div>
        </div>
      </header>
      
      <main className="shop-main">
        <div className="shop-banner">
          <div className="banner-content">
            <h2>🎉 특가 이벤트 진행중!</h2>
            <p>모든 상품 최대 30% 할인</p>
          </div>
        </div>
        
        {loading ? (
          <div className="loading">상품을 불러오는 중...</div>
        ) : (
          <ImageGallery images={images} />
        )}
      </main>
    </div>
  );
};

export default ShopPage;
