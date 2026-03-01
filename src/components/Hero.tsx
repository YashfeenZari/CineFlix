import type { Movie } from '../types/movie'
import './Hero.css'

interface HeroProps {
  movie: Movie | null
  loading: boolean
}

export function Hero({ movie, loading }: HeroProps) {
  if (loading) {
    return (
      <section className="hero hero-loading">
        <div className="hero-content">
          <h2 className="hero-title">CineFlix</h2>
          <p className="hero-desc">Loading featured title...</p>
        </div>
      </section>
    )
  }

  const backdrop = movie?.Backdrop && movie.Backdrop !== 'N/A' ? movie.Backdrop : null
  const poster = movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : null
  const heroImageUrl = backdrop ?? poster

  return (
    <section className="hero">
      {heroImageUrl && (
        <div className="hero-backdrop">
          <img src={heroImageUrl} alt="" aria-hidden />
          <div className="hero-backdrop-overlay" />
        </div>
      )}
      <div className="hero-content">
        <h2 className="hero-title">{movie?.Title ?? 'CineFlix'}</h2>
        <p className="hero-meta">
          {movie?.Year && <span>{movie.Year}</span>}
          {movie?.Type && <span className="hero-type">{movie.Type}</span>}
        </p>
        <p className="hero-desc">
          Discover thousands of movies and series. Browse by category below.
        </p>
      </div>
    </section>
  )
}
