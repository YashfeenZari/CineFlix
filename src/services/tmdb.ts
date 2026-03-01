import type {
  Movie,
  MovieRowData,
  TmdbMovieResponse,
  TmdbMovieResult,
} from '../types/movie'

const API_KEY = '6a4fb3d195ce5a09b0935ff81fcb48eb'
const isDev = import.meta.env.DEV
const API_BASE = isDev ? '/tmdb/3' : 'https://api.themoviedb.org/3'
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280'

/** Genre ID to category name for rows */
const GENRE_ROWS: { id: number; category: string }[] = [
  { id: 28, category: 'Action' },
  { id: 35, category: 'Comedy' },
  { id: 18, category: 'Drama' },
  { id: 53, category: 'Thriller' },
  { id: 878, category: 'Sci-Fi' },
  { id: 12, category: 'Adventure' },
]

function mapToMovie(item: TmdbMovieResult): Movie {
  const year = item.release_date ? item.release_date.slice(0, 4) : ''
  const poster = item.poster_path ? `${IMAGE_BASE}${item.poster_path}` : ''
  const backdrop = item.backdrop_path ? `${BACKDROP_BASE}${item.backdrop_path}` : ''
  return {
    Title: item.title,
    Year: year,
    imdbID: String(item.id),
    Type: 'movie',
    Poster: poster,
    ...(backdrop && { Backdrop: backdrop }),
  }
}

export async function discoverMoviesByGenre(genreId: number, page = 1): Promise<TmdbMovieResponse> {
  const params = new URLSearchParams({
    api_key: API_KEY,
    with_genres: String(genreId),
    sort_by: 'popularity.desc',
    page: String(page),
  })
  const res = await fetch(`${API_BASE}/discover/movie?${params}`)
  if (!res.ok) throw new Error('TMDB request failed')
  return res.json() as Promise<TmdbMovieResponse>
}

export async function fetchMovieRows(): Promise<MovieRowData[]> {
  const results: MovieRowData[] = []
  for (const { id, category } of GENRE_ROWS) {
    const data = await discoverMoviesByGenre(id)
    const movies = (data.results ?? []).slice(0, 12).map(mapToMovie)
    if (movies.length > 0) {
      results.push({ category, movies })
    }
  }
  return results
}
