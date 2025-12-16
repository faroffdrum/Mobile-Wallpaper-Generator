import React, { useState, useRef, useEffect } from 'react';
import { Wallpaper } from './types';
import { generateWallpapers } from './services/geminiService';
import WallpaperCard from './components/WallpaperCard';
import FullScreenViewer from './components/FullScreenViewer';
import LoadingOverlay from './components/LoadingOverlay';
import { Sparkles, Search, Image as ImageIcon } from 'lucide-react';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Suggestion chips to help users get started
  const suggestions = [
    "비오는 서정적인 도시 풍경",
    "파스텔 톤의 구름 위 세상",
    "사이버펑크 서울의 밤거리",
    "미니멀한 숲속의 아침"
  ];

  const handleGenerate = async (searchPrompt: string) => {
    if (!searchPrompt.trim()) return;

    setIsLoading(true);
    setError(null);
    
    // Close keyboard on mobile
    if (inputRef.current) {
      inputRef.current.blur();
    }

    try {
      const generatedImages = await generateWallpapers(searchPrompt);
      
      const newWallpapers: Wallpaper[] = generatedImages.map((url, index) => ({
        id: `${Date.now()}-${index}`,
        url,
        prompt: searchPrompt,
        createdAt: Date.now()
      }));

      // Replace existing wallpapers with new batch (or could append if preferred, but replacement is cleaner for "sessions")
      setWallpapers(newWallpapers);
    } catch (err: any) {
      setError(err.message || "이미지 생성에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemix = (remixPrompt: string) => {
    setPrompt(remixPrompt);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleGenerate(prompt);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white pb-24">
      {/* Header */}
      <header className="p-6 pt-8 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-md z-30 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-purple-500 to-blue-500 p-2 rounded-lg">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">MoodPaper</h1>
        </div>
        <div className="text-xs text-gray-500 font-medium px-2 py-1 border border-white/10 rounded-full">
          AI Generated
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 max-w-md mx-auto w-full">
        {/* Empty State */}
        {wallpapers.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
            <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mb-2 animate-bounce-slow">
              <ImageIcon className="text-gray-700 w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
              어떤 분위기를 원하시나요?
            </h2>
            <p className="text-gray-400 text-sm max-w-[80%] leading-relaxed">
              원하는 느낌, 색상, 풍경을 입력하면 AI가 세상에 하나뿐인 배경화면을 만들어드립니다.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setPrompt(s);
                    handleGenerate(s);
                  }}
                  className="px-4 py-2 bg-gray-900 hover:bg-gray-800 border border-white/5 rounded-full text-xs text-gray-300 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-200 px-4 py-3 rounded-xl text-sm mb-6 text-center">
            {error}
          </div>
        )}

        {/* Results Grid */}
        {wallpapers.length > 0 && (
          <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-lg font-semibold text-white">생성 결과</h3>
              <span className="text-xs text-gray-500">{wallpapers.length}개 이미지</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {wallpapers.map((wallpaper) => (
                <WallpaperCard 
                  key={wallpaper.id} 
                  wallpaper={wallpaper} 
                  onClick={setSelectedWallpaper} 
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom Input */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/95 to-transparent z-30">
        <div className="max-w-md mx-auto w-full">
          <form onSubmit={onSubmit} className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-purple-400 transition-colors" />
            </div>
            <input
              ref={inputRef}
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="예: 보라색 네온 조명의 빗속 도시"
              className="w-full bg-gray-900 border border-gray-800 text-white pl-12 pr-14 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all placeholder:text-gray-600 shadow-xl"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!prompt.trim() || isLoading}
              className="absolute right-2 top-2 bottom-2 aspect-square bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:bg-gray-700 text-white rounded-xl flex items-center justify-center transition-colors"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Overlays */}
      <LoadingOverlay isVisible={isLoading} />
      
      <FullScreenViewer 
        wallpaper={selectedWallpaper} 
        onClose={() => setSelectedWallpaper(null)}
        onRemix={handleRemix}
      />
    </div>
  );
};

export default App;