export interface FastApiValidationItem {
  loc?: Array<string | number>;
  msg?: string;
  type?: string;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly details?: FastApiValidationItem[];

  constructor(
    message: string,
    status: number,
    details?: FastApiValidationItem[],
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function parseFastApiError(
  status: number,
  payload: unknown,
  fallback = "Request failed",
): ApiError {
  if (payload && typeof payload === "object" && "detail" in payload) {
    const detail = (payload as { detail: unknown }).detail;

    if (typeof detail === "string" && detail.trim()) {
      return new ApiError(detail, status);
    }

    if (Array.isArray(detail)) {
      const items = detail as FastApiValidationItem[];
      const first = items[0];
      const field = first?.loc?.slice(-1)[0];
      const msg = first?.msg || fallback;
      const formatted = field ? `${String(field)}: ${msg}` : msg;
      return new ApiError(formatted, status, items);
    }
  }

  return new ApiError(fallback, status);
}
