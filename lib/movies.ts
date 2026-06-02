export type MovieDNA = {
  mindBending: number
  complexStory: number
  sciFi: number
  thriller: number
  emotionalDepth: number
  visualStyle: number
}

export type Movie = {
  id: number
  imdb_id: string | null
  title: string
  original_title: string | null
  original_language: string | null
  overview: string | null
  genres: string[]
  keywords: string[]
  cast: string[]
  crew: string[]
  vote_average: number | null
  popularity: number | null
  poster_url: string | null
  moods: string[]
  dna: MovieDNA
}

export type MovieSummary = {
  id: number
  title: string
  vote_average: number | null
  genres: string[]
  poster_url: string | null
}

export type Recommendation = {
  movie: Movie
  match: number
  score: number
  shared_genres: string[]
  shared_keywords: string[]
  shared_cast: string[]
  reason: string
}

export type RecommendResponse = {
  source: Movie
  recommendations: Recommendation[]
}

export type SearchResponse = {
  query: string
  results: MovieSummary[]
}

export const DNA_LABELS: { key: keyof MovieDNA; label: string }[] = [
  { key: "mindBending", label: "Mind-Bending" },
  { key: "complexStory", label: "Complex Story" },
  { key: "sciFi", label: "Sci-Fi Elements" },
  { key: "thriller", label: "Thriller" },
  { key: "emotionalDepth", label: "Emotional Depth" },
  { key: "visualStyle", label: "Visual Style" },
]

export const STREAMING = ["Netflix", "Prime Video", "Apple TV", "YouTube"] as const

export function moviePosterSrc(movie: Pick<Movie, "poster_url">): string {
  return movie.poster_url || "/placeholder.svg"
}
