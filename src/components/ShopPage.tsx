import React, { useState, useEffect } from 'react';
import './ShopPage.css';
import ImageGallery from './ImageGallery';
import UploadButton from './UploadButton';
import { fetchAllImages } from '../services/imageService';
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
      console.log('🔄 모든 이미지 로딩 시작...');
      
      const allImages = await fetchAllImages();
      setImages(allImages);
      
      console.log(`✅ 총 ${allImages.length}개의 이미지 로딩 완료`);
    } catch (error) {
      console.error('❌ 이미지 로딩 실패:', error);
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
      
      // 업로드 성공 후 S3에서 최신 이미지 목록 다시 가져오기
      console.log('🔄 업로드 완료, 이미지 목록 새로고침...');
      await loadImages(); // S3 이미지 목록 새로고침
      
      alert('상품이 성공적으로 등록되었습니다!');
    } catch (error) {
      console.error('=== 상품 등록 실패 상세 정보 ===');
      console.error('에러 객체:', error);
      console.error('에러 타입:', typeof error);
      
      if (error instanceof Error) {
        console.error('에러 메시지:', error.message);
        console.error('에러 스택:', error.stack);
      }
      
      // 실제 에러 메시지를 사용자에게 표시
      let errorMessage = '상품 등록에 실패했습니다.';
      
      if (error instanceof Error) {
        // 에러 메시지를 그대로 표시하되, 너무 기술적인 내용은 간소화
        if (error.message.length > 100) {
          errorMessage = `${error.message.substring(0, 100)}...`;
        } else {
          errorMessage = error.message;
        }
      } else {
        errorMessage = `알 수 없는 오류: ${String(error)}`;
      }
      
      alert(`❌ ${errorMessage}\n\n개발자 도구 콘솔에서 더 자세한 정보를 확인하세요.`);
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
            <button 
              className="refresh-btn"
              onClick={loadImages}
              disabled={loading}
              title="상품 목록 새로고침"
            >
              {loading ? '🔄' : '🔃'}
            </button>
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
