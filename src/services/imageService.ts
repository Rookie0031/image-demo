import axios from 'axios';
import { ImageData } from '../types';

// 고화질 사람 이미지 데이터 가져오기
export const fetchPublicImages = async (): Promise<ImageData[]> => {
  try {
    // E-Commerce 상품 이미지 데이터
    const products = [
      { id: 1, name: '프리미엄 무선 헤드폰', price: 129000, originalPrice: 159000, category: '전자제품', photoId: '1505740420928-5e560c06d30e' },
      { id: 2, name: '스마트워치 Pro', price: 299000, originalPrice: 349000, category: '웨어러블', photoId: '1523275335684-37898b6baf30' },
      { id: 3, name: '미니멀 백팩', price: 89000, originalPrice: 119000, category: '패션', photoId: '1553062407-98eeb64c6a62' },
      { id: 4, name: '아로마 캔들 세트', price: 45000, originalPrice: 59000, category: '홈데코', photoId: '1602143407151-7b1dc5c5c2b5' },
      { id: 5, name: '프리미엄 커피머신', price: 189000, originalPrice: 229000, category: '주방용품', photoId: '1495474472287-c1ab71c4f3d5' },
      { id: 6, name: '요가 매트 프로', price: 69000, originalPrice: 89000, category: '운동용품', photoId: '1544367567-0f2fcb009e0b' },
      { id: 7, name: '블루투스 스피커', price: 79000, originalPrice: 99000, category: '전자제품', photoId: '1608043152269-4e3d0e0e2d7c' },
      { id: 8, name: '스킨케어 세트', price: 125000, originalPrice: 155000, category: '뷰티', photoId: '1556228578-8c89e6adf883' },
      { id: 9, name: '게이밍 키보드', price: 159000, originalPrice: 199000, category: '게이밍', photoId: '1541140532154-b024046d4b0e' },
      { id: 10, name: '식물 화분 세트', price: 35000, originalPrice: 49000, category: '가드닝', photoId: '1416879595882-3373a0480b5b' }
    ];
    
    return products.map((product) => ({
      id: product.id.toString(),
      url: `https://images.unsplash.com/photo-${product.photoId}?w=600&h=400&fit=crop&auto=format&q=80`,
      title: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      category: product.category,
      thumbnailUrl: `https://images.unsplash.com/photo-${product.photoId}?w=300&h=200&fit=crop&auto=format&q=80`
    }));
  } catch (error) {
    console.error('이미지 API 호출 실패:', error);
    
    // 대체 이미지 데이터 (API 실패 시) - 사람 이미지
    const peopleImages = [
      { id: 1, name: '김민수', profession: '개발자', gender: 'men' },
      { id: 2, name: '이지영', profession: '디자이너', gender: 'women' },
      { id: 3, name: '박준호', profession: '마케터', gender: 'men' },
      { id: 4, name: '최서연', profession: '기획자', gender: 'women' },
      { id: 5, name: '정우진', profession: '사진작가', gender: 'men' },
      { id: 6, name: '강하늘', profession: '작가', gender: 'women' },
      { id: 7, name: '윤소희', profession: '아티스트', gender: 'women' },
      { id: 8, name: '임태현', profession: '엔지니어', gender: 'men' },
      { id: 9, name: '한예린', profession: '컨설턴트', gender: 'women' },
      { id: 10, name: '조민재', profession: '창업가', gender: 'men' }
    ];
    
    return peopleImages.map((person) => ({
      id: person.id.toString(),
      url: `https://randomuser.me/api/portraits/${person.gender}/${person.id}.jpg`,
      title: `${person.name} - ${person.profession}`,
      thumbnailUrl: `https://randomuser.me/api/portraits/${person.gender}/${person.id}.jpg`
    }));
  }
};
