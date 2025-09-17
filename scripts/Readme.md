#!/bin/bash

# ShopHub 배포 스크립트
# S3 + CloudFront 배포 자동화

set -e  # 에러 발생 시 스크립트 종료

# 색상 코드
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 설정 변수 (여기를 수정하세요!)
S3_BUCKET="shophub-landing-page-your-unique-id"
CLOUDFRONT_DISTRIBUTION_ID="your-distribution-id"
AWS_REGION="ap-northeast-2"

echo -e "${BLUE}🚀 ShopHub 배포 시작...${NC}"

# 1. 의존성 설치
echo -e "${YELLOW}📦 의존성 설치 중...${NC}"
npm install

# 2. 프로덕션 빌드
echo -e "${YELLOW}🔨 프로덕션 빌드 생성 중...${NC}"
npm run build

# 3. 빌드 결과 확인
if [ ! -d "build" ]; then
    echo -e "${RED}❌ 빌드 실패: build 폴더가 없습니다.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ 빌드 성공!${NC}"

# 4. S3에 업로드
echo -e "${YELLOW}☁️ S3에 업로드 중...${NC}"
aws s3 sync build/ s3://$S3_BUCKET \
    --region $AWS_REGION \
    --delete \
    --cache-control "public, max-age=31536000" \
    --exclude "*.html" \
    --exclude "service-worker.js"

# HTML 파일은 캐시 제어를 다르게 설정
aws s3 sync build/ s3://$S3_BUCKET \
    --region $AWS_REGION \
    --delete \
    --cache-control "public, max-age=0, must-revalidate" \
    --include "*.html" \
    --include "service-worker.js"

echo -e "${GREEN}✅ S3 업로드 완료!${NC}"

# 5. CloudFront 캐시 무효화
if [ "$CLOUDFRONT_DISTRIBUTION_ID" != "your-distribution-id" ]; then
    echo -e "${YELLOW}🔄 CloudFront 캐시 무효화 중...${NC}"
    aws cloudfront create-invalidation \
        --distribution-id $CLOUDFRONT_DISTRIBUTION_ID \
        --paths "/*"
    echo -e "${GREEN}✅ CloudFront 캐시 무효화 완료!${NC}"
else
    echo -e "${YELLOW}⚠️ CloudFront Distribution ID가 설정되지 않았습니다.${NC}"
fi

# 6. 배포 완료
echo -e "${GREEN}🎉 배포 완료!${NC}"
echo -e "${BLUE}📍 S3 웹사이트 URL: http://$S3_BUCKET.s3-website-$AWS_REGION.amazonaws.com${NC}"

if [ "$CLOUDFRONT_DISTRIBUTION_ID" != "your-distribution-id" ]; then
    echo -e "${BLUE}🌐 CloudFront URL: https://your-domain.cloudfront.net${NC}"
fi

echo -e "${YELLOW}💡 배포 시간: 약 2-5분 후 전 세계에서 접근 가능합니다.${NC}"
