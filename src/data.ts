export const API_URL = "https://sipboss.kpfi.co.id";

export interface DataCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  is_active: boolean;
  Blog: DataBlog[];
}
export interface DataBlog {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
  body: string;
  view: number;
  like: number;
  dislike: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  keyword: string;
  Category: DataCategory;
}
