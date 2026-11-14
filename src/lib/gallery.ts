export type GalleryProject = {
  id: string;
  title: string;
  track: string | null;
  tagline: string;
  description: string;
  builtWith: string | null;
  videoUrl: string | null;
  demoUrl: string | null;
  repoUrl: string | null;
  deckUrl: string | null;
  coverUrl: string | null;
  award: string | null;
  teamName: string;
  members: { name: string; role: string | null }[];
};

export type GalleryResponse = { open: boolean; projects: GalleryProject[] };
