import type { Movie, RecommendResponse, SearchResponse } from "@/lib/movies"

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "")

function url(path: string): string {
  // When NEXT_PUBLIC_API_URL is unset we hit the Next.js rewrite proxy (relative path).
  if (!API_BASE) return path
  return `${API_BASE}${path}`
}

async function getJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url(path), {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  })
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`
    try {
      const body = await res.json()
      if (body?.detail) detail = body.detail
    } catch {
      /* ignore */
    }
    throw new ApiError(detail, res.status)
  }
  return (await res.json()) as T
}

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
    this.name = "ApiError"
  }
}

export type Health = {
  status: string
  model_loaded: boolean
  movies_count: number
  tfidf_shape: [number, number]
  model_path: string
}

export function getHealth(): Promise<Health> {
  return getJSON<Health>("/api/health")
}

export function searchMovies(query: string, limit = 8): Promise<SearchResponse> {
  const q = encodeURIComponent(query)
  return getJSON<SearchResponse>(`/api/movies/search?q=${q}&limit=${limit}`)
}

export function getMovie(id: number): Promise<Movie> {
  return getJSON<Movie>(`/api/movies/${id}`)
}

export function recommendByTitle(title: string, limit = 8): Promise<RecommendResponse> {
  const q = encodeURIComponent(title)
  return getJSON<RecommendResponse>(`/api/recommend?title=${q}&limit=${limit}`)
}

export function recommendById(movieId: number, limit = 8): Promise<RecommendResponse> {
  return getJSON<RecommendResponse>(
    `/api/recommend?movie_id=${movieId}&limit=${limit}`,
  )
}

export function recommendRandom(limit = 8): Promise<RecommendResponse> {
  return getJSON<RecommendResponse>(`/api/recommend/random?limit=${limit}`)
}
