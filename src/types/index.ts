export type User = {
  id: string;
  email: string;
  username: string;
  created_at: string;
};

export type Post = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  created_at: string;
};

export type Comment = {
  id: string;
  postId: string;
  userId: string;
  content: string;
  created_at: string;
};

export type ApiResponse<T> = {
  data: T;
  error?: string;
};