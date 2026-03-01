import { useEffect, useState } from 'react'
import type { Movie, MovieRowData } from './types/movie'
import { fetchMovieRows } from './services/tmdb'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MovieRow } from './components/MovieRow'
import './App.css'

export default function App() {
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null)
  const [rows, setRows] = useState<MovieRowData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setError(null)
        const allRows = await fetchMovieRows()

        if (cancelled) return

        setRows(allRows)
        if (allRows.length > 0 && allRows[0].movies.length > 0) {
          setHeroMovie(allRows[0].movies[0])
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Failed to load movies')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="app">
      <Header />
      <main className="main">
        <Hero movie={heroMovie} loading={loading && !error} />
        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}
        {!loading && rows.length === 0 && !error && (
          <p className="empty-state">No movies found. Check your connection or try again later.</p>
        )}
        {rows.map((row) => (
          <MovieRow key={row.category} row={row} />
        ))}
      </main>
    </div>
  )
}
