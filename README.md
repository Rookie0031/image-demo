# 이미지 갤러리 & S3 업로드 데모

React를 사용하여 구축된 이미지 갤러리 애플리케이션입니다. 공공 API에서 이미지를 가져와서 격자 형태로 표시하고, 사용자가 새로운 이미지를 AWS S3에 업로드할 수 있습니다.

## 기능

- 📸 공공 API에서 10장의 이미지를 격자 형태로 표시
- ⬆️ 우측 상단 업로드 버튼을 통한 이미지 업로드
- ☁️ AWS S3 버킷에 이미지 저장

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
S3 Access 관련한 Policy 추가할 것!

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


---

### CORS 설정

```
[
    {
        "AllowedHeaders": [
            "*"
        ],
        "AllowedMethods": [
            "GET",
            "PUT",
            "POST",
            "DELETE",
            "HEAD"
        ],
        "AllowedOrigins": [
            "http://localhost:3000",
            "http://localhost:3001",
            "http://localhost:3002",
            "https://localhost:3000"
        ],
        "ExposeHeaders": []
    }
]
```