import axios from 'axios';
import { ImageData } from '../types';
import { S3Client, ListObjectsV2Command, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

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

// S3 클라이언트 설정 (s3Service.ts와 동일한 설정)
const s3Client = new S3Client({
  region: process.env.REACT_APP_AWS_REGION || 'ap-northeast-2',
  credentials: {
    accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.REACT_APP_AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.REACT_APP_S3_BUCKET_NAME || 'temp-image-uploader';

// S3에서 업로드된 이미지들 가져오기
export const fetchS3Images = async (): Promise<ImageData[]> => {
  try {
    console.log('S3에서 이미지 목록 가져오기 시작...');
    console.log('버킷명:', BUCKET_NAME);
    
    const command = new ListObjectsV2Command({
      Bucket: BUCKET_NAME,
      Prefix: 'images/', // images/ 폴더 내의 파일들만 가져오기
      MaxKeys: 50 // 최대 50개까지만
    });

    const response = await s3Client.send(command);
    console.log('S3 응답:', response);

    if (!response.Contents || response.Contents.length === 0) {
      console.log('S3에 업로드된 이미지가 없습니다.');
      return [];
    }

    const filteredItems = response.Contents.filter(item => {
      // 폴더가 아닌 실제 파일만 필터링
      const isFile = item.Key && 
                     !item.Key.endsWith('/') && 
                     /\.(jpg|jpeg|png|gif|webp)$/i.test(item.Key);
      
      console.log(`파일 필터링: ${item.Key} -> ${isFile ? '포함' : '제외'}`);
      return isFile;
    });

    const s3Images = await Promise.all(
      filteredItems.map(async (item, index) => {
        const fileName = item.Key?.split('/').pop() || `image-${index}`;
        
        // Pre-signed URL 생성 (읽기용)
        let imageUrl: string;
        
        try {
          const getCommand = new GetObjectCommand({
            Bucket: BUCKET_NAME,
            Key: item.Key,
          });
          
          // 1시간 유효한 읽기용 Pre-signed URL 생성
          imageUrl = await getSignedUrl(s3Client, getCommand, { 
            expiresIn: 3600 // 1시간
          });
          
          console.log(`Pre-signed URL 생성 성공: ${item.Key}`);
          
        } catch (error) {
          console.error(`Pre-signed URL 생성 실패 (${item.Key}):`, error);
          // 실패 시 직접 URL 사용 (public access가 있다면 동작)
          const region = process.env.REACT_APP_AWS_REGION || 'ap-northeast-2';
          imageUrl = `https://${BUCKET_NAME}.s3.${region}.amazonaws.com/${item.Key}`;
        }
        
        console.log(`S3 이미지 생성:`, {
          key: item.Key,
          fileName: fileName,
          imageUrl: imageUrl.substring(0, 100) + '...', // URL 일부만 로그
          size: item.Size,
          lastModified: item.LastModified
        });
        
        return {
          id: `s3-${item.Key?.replace(/[^a-zA-Z0-9]/g, '-') || index}`,
          url: imageUrl,
          title: fileName.split('.')[0] || '업로드된 상품',
          thumbnailUrl: imageUrl,
          price: Math.floor(Math.random() * 200000) + 30000, // 랜덤 가격
          originalPrice: undefined,
          category: '업로드 상품'
        };
      })
    );

    console.log(`S3에서 ${s3Images.length}개의 이미지를 가져왔습니다.`);
    return s3Images;
    
  } catch (error) {
    console.error('S3 이미지 목록 가져오기 실패:', error);
    
    // 개발 모드에서 상세한 에러 정보 표시
    if (process.env.NODE_ENV === 'development') {
      console.error('에러 상세 정보:');
      console.error('- 에러 타입:', typeof error);
      console.error('- 에러 메시지:', error instanceof Error ? error.message : String(error));
      
      if (error instanceof Error && error.message.includes('credentials')) {
        console.error('AWS 자격증명 문제일 수 있습니다. 환경변수를 확인해주세요.');
      }
    }
    
    // S3 접근 실패 시 빈 배열 반환 (앱이 중단되지 않도록)
    return [];
  }
};

// 모든 이미지 (기본 상품 + S3 업로드 이미지) 가져오기
export const fetchAllImages = async (): Promise<ImageData[]> => {
  try {
    console.log('모든 이미지 데이터 로딩 시작...');
    
    // 병렬로 두 데이터 소스에서 이미지 가져오기
    const [publicImages, s3Images] = await Promise.all([
      fetchPublicImages(),
      fetchS3Images()
    ]);

    console.log(`기본 상품 이미지: ${publicImages.length}개`);
    console.log(`S3 업로드 이미지: ${s3Images.length}개`);
    
    // S3 이미지를 맨 앞에 배치 (최신 업로드된 것들이 먼저 보이도록)
    const allImages = [...s3Images, ...publicImages];
    
    console.log(`총 ${allImages.length}개의 이미지 로딩 완료`);
    return allImages;
    
  } catch (error) {
    console.error('이미지 데이터 로딩 중 오류:', error);
    
    // 오류 발생 시 최소한 기본 이미지라도 표시
    try {
      const publicImages = await fetchPublicImages();
      console.warn('S3 이미지 로딩 실패, 기본 이미지만 표시합니다.');
      return publicImages;
    } catch (fallbackError) {
      console.error('기본 이미지 로딩도 실패:', fallbackError);
      return [];
    }
  }
};
