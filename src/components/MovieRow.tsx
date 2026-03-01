import type { MovieRowData as RowData } from '../types/movie'
import { MovieCard } from './MovieCard'
import './MovieRow.css'

interface MovieRowProps {
  row: RowData
}

export function MovieRow({ row }: MovieRowProps) {
  const title = row.category.charAt(0).toUpperCase() + row.category.slice(1)

  return (
    <section className="movie-row">
      <h3 className="movie-row-title">{title}</h3>
      <div className="movie-row-slider">
        <div className="movie-row-list">
          {row.movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  )
}
