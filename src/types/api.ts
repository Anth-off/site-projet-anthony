export interface ApiMetadata {
  readonly generatedAt: string;
}

export interface ApiSuccess<T> {
  readonly data: T;
  readonly meta: ApiMetadata;
}

export interface ApiErrorDetails {
  readonly code: string;
  readonly message: string;
  readonly requestId: string;
}

export interface ApiErrorResponse {
  readonly error: ApiErrorDetails;
}

export interface ProjectSummary {
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly status: "en cours" | "disponible";
  readonly tags: readonly string[];
  readonly repositoryUrl: string;
  readonly featured: boolean;
}

export interface HealthStatus {
  readonly status: "ok";
}
