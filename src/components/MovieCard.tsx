import type { Movie } from '../types/movie'
import './MovieCard.css'

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null

  return (
    <div className="movie-card">
      <div className="movie-card-poster">
        {posterUrl ? (
          <img src={posterUrl} alt={movie.Title} loading="lazy" />
        ) : (
          <div className="movie-card-placeholder">
            <span>{movie.Title.slice(0, 2)}</span>
          </div>
        )}
      </div>
      <div className="movie-card-info">
        <span className="movie-card-title">{movie.Title}</span>
        <span className="movie-card-year">{movie.Year}</span>
      </div>
    </div>
  )
}
