import React from 'react';
import { Wallpaper } from '../types';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
  onClick: (wallpaper: Wallpaper) => void;
}

const WallpaperCard: React.FC<WallpaperCardProps> = ({ wallpaper, onClick }) => {
  return (
    <div 
      onClick={() => onClick(wallpaper)}
      className="relative aspect-[9/16] rounded-xl overflow-hidden cursor-pointer group touch-manipulation active:scale-95 transition-transform duration-200 border border-white/10"
    >
      <img 
        src={wallpaper.url} 
        alt={wallpaper.prompt} 
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
        <span className="text-white text-xs font-medium bg-white/20 backdrop-blur-md px-2 py-1 rounded-full">
          크게 보기
        </span>
      </div>
    </div>
  );
};

export default WallpaperCard;