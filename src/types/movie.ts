export interface Movie {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
  /** High-res backdrop URL for hero/banner (TMDB w1280); optional. */
  Backdrop?: string
}

export interface MovieRowData {
  category: string
  movies: Movie[]
}

/** TMDB API movie result (search/discover) */
export interface TmdbMovieResult {
  id: number
  title: string
  release_date?: string
  poster_path?: string | null
  backdrop_path?: string | null
  overview?: string
  vote_average?: number
  genre_ids?: number[]
}

/** TMDB API search/discover response */
export interface TmdbMovieResponse {
  page: number
  results: TmdbMovieResult[]
  total_pages: number
  total_results: number
}
