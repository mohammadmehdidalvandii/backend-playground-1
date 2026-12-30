export interface Course {
  id: number;
  title: string;
  description?: string | null;
  price?: number | string;
  createdAt?: string;
}

export interface CoursesResponse {
  data: Course[];
}