
export enum SafetyRating {
  HIGH = 'High Safety',
  MODERATE = 'Moderate',
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  region: string;
  category: string;
  description: string;
  history: string;
  price: string;
  safety: SafetyRating;
  imageUrl: string;
  galleryImages?: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Experience {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  description: string;
  price: string;
  imageUrl: string;
  tag?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  category: string;
  date: string;
  author?: string;
  excerpt: string;
  imageUrl: string;
  readTime?: string;
}
