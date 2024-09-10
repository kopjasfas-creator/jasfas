export interface IBlog {
  title: string;
  slug: string;
  excerp: string;
  image: string | null | undefined;
  created_at: string;
  updated_at: string;
}
export interface ICategory {
  id: string;
  title: string;
  slug: string;
  blogs: IBlog[];
}
