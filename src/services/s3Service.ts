import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';

// S3 클라이언트 설정
// 실제 사용 시에는 환경변수나 AWS Cognito를 통해 자격증명을 관리하세요
const s3Client = new S3Client({
  region: process.env.REACT_APP_AWS_REGION || 'ap-northeast-2',
  credentials: {
    accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.REACT_APP_AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.REACT_APP_S3_BUCKET_NAME || 'your-bucket-name';

export const uploadToS3 = async (file: File): Promise<string> => {
  try {
    // 파일명을 UUID로 생성하여 중복 방지
    const fileExtension = file.name.split('.').pop();
    const fileName = `images/${uuidv4()}.${fileExtension}`;
    
    // Pre-signed URL 생성을 위한 PutObjectCommand 생성
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: fileName,
      ContentType: file.type,
      // ACL 제거 - Pre-signed URL에서는 불필요
    });

    // Pre-signed URL 생성 (15분 유효)
    const presignedUrl = await getSignedUrl(s3Client, command, { 
      expiresIn: 900 // 15분 = 900초
    });
    
    console.log('Pre-signed URL 생성 완료:', presignedUrl);
    
    // Pre-signed URL로 파일 업로드
    const uploadResponse = await fetch(presignedUrl, {
      method: 'PUT',
      body: file,
      headers: {
        'Content-Type': file.type,
      },
    });

    if (!uploadResponse.ok) {
      throw new Error(`업로드 실패: ${uploadResponse.status} ${uploadResponse.statusText}`);
    }
    
    console.log('S3 업로드 성공!');
    
    // 업로드된 파일의 URL 반환 (쿼리 파라미터 제거)
    const imageUrl = `https://${BUCKET_NAME}.s3.${process.env.REACT_APP_AWS_REGION || 'ap-northeast-2'}.amazonaws.com/${fileName}`;
    
    return imageUrl;
  } catch (error) {
    console.error('S3 업로드 오류:', error);
    
    // 개발/테스트 목적으로 임시 URL 반환 (실제 환경에서는 제거하세요)
    if (process.env.NODE_ENV === 'development') {
      console.warn('개발 모드: 실제 S3 업로드 대신 임시 URL을 사용합니다.');
      return URL.createObjectURL(file);
    }
    
    throw new Error('이미지 업로드에 실패했습니다.');
  }
};
