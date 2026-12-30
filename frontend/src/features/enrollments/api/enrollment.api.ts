import { apiRequest } from "../../../shared/api/client";
import type {
  Enrollment,
  EnrollmentPayload,
  EnrollmentsResponse,
} from "../types/enrollment.types";

export function getEnrollmentsRequest(): Promise<EnrollmentsResponse> {
  return apiRequest<EnrollmentsResponse>("/enrollments");
}

export function createEnrollmentRequest(
  payload: EnrollmentPayload
): Promise<{ data: Enrollment }> {
  return apiRequest<{ data: Enrollment }>("/enrollments", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function deleteEnrollmentRequest(id: number): Promise<void> {
  return apiRequest<void>(`/enrollments/${id}`, {
    method: "DELETE",
  });
}