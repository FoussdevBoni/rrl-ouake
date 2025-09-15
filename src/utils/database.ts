// src/types/index.ts
export interface Post {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  slug: string;
  categories: number[];
  featured_media: number;
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string; alt_text: string }>;
    'wp:term'?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
}

export interface Announcement extends Post {
  acf?: {
    is_important?: boolean;
    expiry_date?: string;
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
}

// src/services/wordpress.ts



// src/utils/date.ts
