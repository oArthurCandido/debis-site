export type VideosType = VideoType[];
export type AudiosType = AudioType[];

export type VideoType = {
  id: number;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
};

export type AudioType = {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  audio: string;
  position: number;
  duration: string;
  category: [string];
  tags: [string];
};
