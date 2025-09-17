import React, { useRef } from 'react';
import './UploadButton.css';

interface UploadButtonProps {
  onUpload: (file: File) => void;
  uploading: boolean;
}

const UploadButton: React.FC<UploadButtonProps> = ({ onUpload, uploading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // 이미지 파일인지 확인
      if (!file.type.startsWith('image/')) {
        alert('이미지 파일만 업로드 가능합니다.');
        return;
      }
      
      // 파일 크기 확인 (10MB 제한)
      if (file.size > 10 * 1024 * 1024) {
        alert('파일 크기는 10MB 이하여야 합니다.');
        return;
      }
      
      onUpload(file);
    }
    
    // 입력 초기화 (같은 파일 다시 선택 가능하도록)
    event.target.value = '';
  };

  return (
    <div className="upload-button-container">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="file-input"
      />
      <button
        onClick={handleButtonClick}
        disabled={uploading}
        className={`upload-button ${uploading ? 'uploading' : ''}`}
      >
        {uploading ? (
          <>
            <div className="spinner"></div>
            업로드 중...
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17,8 12,3 7,8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
상품 등록
          </>
        )}
      </button>
    </div>
  );
};

export default UploadButton;
