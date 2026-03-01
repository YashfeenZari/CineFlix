import './Header.css'

export function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">CineFlix</h1>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#movies">Movies</a>
          <a href="#series">Series</a>
        </nav>
      </div>
    </header>
  )
}
