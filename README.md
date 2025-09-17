# 이미지 갤러리 & S3 업로드 데모

React를 사용하여 구축된 이미지 갤러리 애플리케이션입니다. 공공 API에서 이미지를 가져와서 격자 형태로 표시하고, 사용자가 새로운 이미지를 AWS S3에 업로드할 수 있습니다.

## 기능

- 📸 공공 API에서 10장의 이미지를 격자 형태로 표시
- ⬆️ 우측 상단 업로드 버튼을 통한 이미지 업로드
- ☁️ AWS S3 버킷에 이미지 저장
- 📱 반응형 디자인
- 🎨 모던하고 깔끔한 UI/UX

## 설치 및 실행

1. 의존성 패키지 설치:
```bash
npm install
```

2. 환경 변수 설정:
```bash
# .env 파일 생성 (env.example 파일 참고)
touch .env
```

3. `.env` 파일에 AWS S3 설정 정보 입력:
```env
REACT_APP_AWS_REGION=ap-northeast-2
REACT_APP_AWS_ACCESS_KEY_ID=your_access_key_id
REACT_APP_AWS_SECRET_ACCESS_KEY=your_secret_access_key
REACT_APP_S3_BUCKET_NAME=your-bucket-name
```

4. 애플리케이션 실행:
```bash
npm start
```

## AWS S3 설정 (Pre-signed URL 방식)

### S3 버킷 생성 및 설정

1. AWS 콘솔에서 S3 서비스로 이동
2. 새 버킷 생성
3. **보안 설정 (권장)**:
   - ✅ "Block all public access" 체크 유지
   - ❌ 버킷 정책 불필요
   - ❌ CORS 설정 불필요

### IAM 사용자 설정

1. IAM 콘솔에서 새 사용자 생성
2. 다음 정책 연결:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:PutObject",
                "s3:GetObject"
            ],
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```

### Pre-signed URL 방식의 장점

- 🔒 **보안**: AWS 자격증명이 브라우저에 노출되지 않음
- 🚫 **CORS 불필요**: Pre-signed URL은 이미 서명되어 있어 CORS 설정 불필요
- ⏱️ **임시 접근**: URL이 15분 후 자동 만료되어 보안성 향상
- 🛡️ **퍼블릭 액세스 차단**: "Block all public access" 설정을 유지하면서도 업로드 가능

## ⚠️ 보안 고려사항

### 🔐 환경변수 보안
- **절대 `.env` 파일을 Git에 커밋하지 마세요!**
- `.gitignore`에 `.env` 파일이 포함되어 있는지 확인하세요
- AWS 자격증명은 절대 코드에 하드코딩하지 마세요

### 🛡️ 프로덕션 환경 권장사항
이 예제는 학습 목적으로 클라이언트 사이드에서 직접 AWS 자격증명을 사용합니다. 
실제 프로덕션 환경에서는 다음 방법을 고려하세요:

- AWS Cognito를 사용한 인증
- 서버 사이드 API를 통한 업로드
- Pre-signed URLs 사용
- AWS STS를 통한 임시 자격증명

## 기술 스택

- React 18 + TypeScript
- AWS SDK for JavaScript v3
- Axios (API 호출)
- CSS3 (스타일링)

## 프로젝트 구조

```
src/
├── components/
│   ├── ImageGallery.tsx    # 이미지 격자 표시
│   └── UploadButton.tsx    # 업로드 버튼
├── services/
│   ├── imageService.ts     # 공공 API 호출
│   └── s3Service.ts        # S3 업로드 로직
├── App.tsx                 # 메인 애플리케이션
└── index.tsx              # 진입점
```

## 개발 모드

개발 모드에서는 S3 업로드 실패 시 로컬 임시 URL을 사용하여 기능을 테스트할 수 있습니다.
