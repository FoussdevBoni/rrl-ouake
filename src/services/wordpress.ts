import { Announcement, Category, Post } from "../utils/database";
const WP_BASE_URL = 'https://pythasoft.com/blog/wp-json/wp/v2';
const ACTUALITES_CATEGORY_ID = 6;
const ANNONCES_CATEGORY_ID = 3;

export class WordPressService {

  static async getPosts(params?: {
    per_page?: number;
    page?: number;
    categorie?: number;
  }): Promise<Post[]> {
    const url = new URL(`${WP_BASE_URL}/posts`);
    url.searchParams.append('_embed', 'true');
    url.searchParams.append('_', Date.now().toString()); // <-- force reload

    if (params?.categorie) {
      url.searchParams.append('categories', params.categorie.toString());
    } else {
      const subCategories = await this.getCategories(4);
      if (Array.isArray(subCategories) && subCategories.length > 0) {
        const ids = subCategories.map((cat) => cat.id).join(',');
        url.searchParams.append('categories', ids);
      } else {
        url.searchParams.append('categories', ACTUALITES_CATEGORY_ID.toString());
      }
    }

    if (params?.per_page) url.searchParams.append('per_page', params.per_page.toString());
    if (params?.page) url.searchParams.append('page', params.page.toString());

    const response = await fetch(url.toString(), { cache: 'no-store' });
    return response.json();
  }

  static async getPost(slug: string): Promise<Post> {
    const response = await fetch(`${WP_BASE_URL}/posts?slug=${slug}&_embed=true&_=${Date.now()}`, { cache: 'no-store' });
    const posts = await response.json();
    
    return posts[0];
  }

  static async getAnnouncements(important?: boolean): Promise<Announcement[]> {
    const url = new URL(`${WP_BASE_URL}/posts`);
    url.searchParams.append('_embed', 'true');
    url.searchParams.append('categories', ANNONCES_CATEGORY_ID.toString());
    url.searchParams.append('_', Date.now().toString()); // <-- force reload

    if (important) {
      url.searchParams.append('meta_key', 'is_important');
    }

    const response = await fetch(url.toString(), { cache: 'no-store' });
    return response.json();
  }

  static async getAnnouncement(slug: string): Promise<Announcement> {
    const response = await fetch(`${WP_BASE_URL}/posts?slug=${slug}&_embed=true&_=${Date.now()}`, { cache: 'no-store' });
    const posts = await response.json();
    return posts.find((p: Post) => p.categories?.includes(ANNONCES_CATEGORY_ID));
  }

  static async getCategories(parentId?: number): Promise<Category[]> {
    const url = new URL(`${WP_BASE_URL}/categories`);
    if (parentId !== undefined) {
      url.searchParams.append('parent', parentId.toString());
    }
    url.searchParams.append('_', Date.now().toString()); // <-- force reload

    const response = await fetch(url.toString(), { cache: 'no-store' });
    return response.json();
  }
}
