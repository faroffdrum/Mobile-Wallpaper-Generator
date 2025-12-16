export interface Wallpaper {
  id: string;
  url: string; // Base64 data URL
  prompt: string;
  createdAt: number;
}

export interface GenerationConfig {
  prompt: string;
}

export type ViewMode = 'grid' | 'fullscreen';