import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ isVisible, message = "배경화면 생성 중..." }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <div className="relative">
        <div className="absolute inset-0 bg-purple-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
        <Loader2 className="w-12 h-12 text-purple-400 animate-spin relative z-10" />
      </div>
      <p className="mt-6 text-white text-lg font-medium animate-pulse text-center">
        {message}
      </p>
      <p className="mt-2 text-gray-400 text-sm text-center max-w-xs">
        AI가 4가지 버전의 고화질 이미지를 그리고 있습니다. 잠시만 기다려주세요.
      </p>
    </div>
  );
};

export default LoadingOverlay;