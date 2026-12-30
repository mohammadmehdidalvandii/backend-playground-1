import { apiRequest } from "../../../shared/api/client";
import type {
  Student,
  StudentPayload,
  StudentsResponse,
} from "../types/student.types";

export function getStudentsRequest(): Promise<StudentsResponse> {
  return apiRequest<StudentsResponse>("/students");
}

export function createStudentRequest(
  payload: StudentPayload
): Promise<{ data: Student }> {
  return apiRequest<{ data: Student }>("/students", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateStudentRequest(
  id: number,
  payload: Partial<StudentPayload>
): Promise<{ data: Student }> {
  return apiRequest<{ data: Student }>(`/students/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteStudentRequest(id: number): Promise<void> {
  return apiRequest<void>(`/students/${id}`, {
    method: "DELETE",
  });
}