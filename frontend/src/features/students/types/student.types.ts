export interface Student {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
}

export interface StudentsResponse {
  data: Student[];
}

export interface StudentPayload {
  name: string;
  email: string;
}