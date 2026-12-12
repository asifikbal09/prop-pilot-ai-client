import { API_BASE_URL } from "./config";
import { ApiError, parseFastApiError } from "./errors";
import { getAccessToken, notifyUnauthorized } from "./token";

export type QueryParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export interface RequestOptions {
  params?: QueryParams;
  headers?: HeadersInit;
  signal?: AbortSignal;
  /** Set true on public routes like login/register so a 401 doesn't trigger global logout. */
  skipAuth?: boolean;
}

function buildUrl(path: string, params?: QueryParams): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options: RequestOptions = {},
  contentType: "json" | "form" = "json",
): Promise<T> {
  const headers = new Headers(options.headers);

  if (!options.skipAuth) {
    const token = getAccessToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  let serializedBody: BodyInit | undefined;
  if (body !== undefined) {
    if (contentType === "form") {
      headers.set("Content-Type", "application/x-www-form-urlencoded");
      const formParams = new URLSearchParams();
      for (const [k, v] of Object.entries(body as Record<string, string>)) {
        formParams.set(k, v);
      }
      serializedBody = formParams.toString();
    } else {
      headers.set("Content-Type", "application/json");
      serializedBody = JSON.stringify(body);
    }
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(path, options.params), {
      method,
      headers,
      body: serializedBody,
      signal: options.signal,
    });
  } catch (err) {
    throw new ApiError(
      err instanceof Error
        ? `Cannot reach server: ${err.message}`
        : "Cannot reach PropPilot API server",
      0,
    );
  }

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    if (response.status === 401 && !options.skipAuth) {
      notifyUnauthorized();
    }
    throw parseFastApiError(
      response.status,
      payload,
      response.statusText || "Request failed",
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return payload as T;
}

export const apiClient = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>("GET", path, undefined, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("POST", path, body, options, "json"),
  postForm: <T>(
    path: string,
    body: Record<string, string>,
    options?: RequestOptions,
  ) => request<T>("POST", path, body, options, "form"),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PATCH", path, body, options, "json"),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PUT", path, body, options, "json"),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>("DELETE", path, undefined, options),
};
