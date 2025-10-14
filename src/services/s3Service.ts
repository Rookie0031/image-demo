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

// 환경변수 검증 함수
const validateEnvironment = () => {
  const requiredVars = [
    'REACT_APP_AWS_REGION',
    'REACT_APP_AWS_ACCESS_KEY_ID', 
    'REACT_APP_AWS_SECRET_ACCESS_KEY',
    'REACT_APP_S3_BUCKET_NAME'
  ];
  
  const missing = requiredVars.filter(varName => !process.env[varName]);
  
  if (missing.length > 0) {
    throw new Error(`필수 환경변수가 설정되지 않았습니다: ${missing.join(', ')}`);
  }
  
  if (BUCKET_NAME === 'your-bucket-name') {
    throw new Error('S3 버킷 이름이 설정되지 않았습니다. REACT_APP_S3_BUCKET_NAME 환경변수를 확인해주세요.');
  }
};

export const uploadToS3 = async (file: File): Promise<string> => {
  try {
    // 환경변수 검증
    validateEnvironment();
    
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

    console.log('S3 설정 정보:');
    console.log('- Region:', process.env.REACT_APP_AWS_REGION || 'ap-northeast-2');
    console.log('- Bucket:', BUCKET_NAME);
    console.log('- AccessKeyId 설정됨:', !!process.env.REACT_APP_AWS_ACCESS_KEY_ID);
    console.log('- SecretAccessKey 설정됨:', !!process.env.REACT_APP_AWS_SECRET_ACCESS_KEY);
    console.log('- 파일명:', fileName);
    console.log('- Content-Type:', file.type);
    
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

    console.log('업로드 응답 상태:', uploadResponse.status);
    console.log('업로드 응답 헤더:', uploadResponse.headers);
    
    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text().catch(() => '응답 본문을 읽을 수 없음');
      console.error('업로드 실패 응답 본문:', errorText);
      
      throw new Error(`HTTP ${uploadResponse.status} ${uploadResponse.statusText}: ${errorText}`);
    }
    
    console.log('S3 업로드 성공!');
    
    // 업로드된 파일의 URL 반환 (쿼리 파라미터 제거)
    const imageUrl = `https://${BUCKET_NAME}.s3.${process.env.REACT_APP_AWS_REGION || 'ap-northeast-2'}.amazonaws.com/${fileName}`;
    
    return imageUrl;
  } catch (error) {
    console.error('=== S3 업로드 상세 에러 정보 ===');
    console.error('에러 객체:', error);
    console.error('에러 타입:', typeof error);
    console.error('에러 생성자:', error?.constructor?.name);
    
    if (error instanceof Error) {
      console.error('에러 메시지:', error.message);
      console.error('에러 스택:', error.stack);
    }
    
    // fetch 응답 에러인 경우 추가 정보
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('네트워크 요청 실패 - fetch 에러');
    }
    
    // 개발 모드에서 임시 URL을 사용하려면 명시적으로 환경변수 설정
    if (process.env.NODE_ENV === 'development' && process.env.REACT_APP_USE_MOCK_UPLOAD === 'true') {
      console.warn('개발 모드: 임시 URL을 사용합니다.');
      return URL.createObjectURL(file);
    }
    
    // 실제 에러 내용을 그대로 전달
    if (error instanceof Error) {
      throw new Error(`업로드 실패: ${error.message}`);
    }
    
    throw new Error(`업로드 실패: ${String(error)}`);
  }
};
