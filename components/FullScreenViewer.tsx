import React from 'react';
import { X, Download, RefreshCw } from 'lucide-react';
import { Wallpaper } from '../types';

interface FullScreenViewerProps {
  wallpaper: Wallpaper | null;
  onClose: () => void;
  onRemix: (prompt: string) => void;
}

const FullScreenViewer: React.FC<FullScreenViewerProps> = ({ wallpaper, onClose, onRemix }) => {
  if (!wallpaper) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = wallpaper.url;
    link.download = `moodpaper-${wallpaper.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRemix = () => {
    onRemix(wallpaper.prompt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 bg-black flex flex-col animate-in fade-in duration-200">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-50 bg-gradient-to-b from-black/60 to-transparent">
        <button 
          onClick={onClose}
          className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Image Container */}
      <div className="flex-1 flex items-center justify-center p-4">
        <img 
          src={wallpaper.url} 
          alt="Full screen wallpaper" 
          className="max-h-full max-w-full rounded-lg shadow-2xl object-contain"
        />
      </div>

      {/* Bottom Action Bar */}
      <div className="pb-8 pt-4 px-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-50 flex gap-4 justify-center">
        <button 
          onClick={handleRemix}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-gray-800 text-white rounded-xl font-semibold active:scale-95 transition-all hover:bg-gray-700"
        >
          <RefreshCw size={20} />
          Remix
        </button>
        <button 
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-white text-black rounded-xl font-bold shadow-lg shadow-white/10 active:scale-95 transition-all hover:bg-gray-200"
        >
          <Download size={20} />
          다운로드
        </button>
      </div>
    </div>
  );
};

export default FullScreenViewer;