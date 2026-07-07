export default function SearchBar({ value, onChange, onSubmit, total, learnedCount }) {
  return (
    <div className="search-card">
      <div>
        <p className="section-label">Resumo</p>
        <h2>Suas habilidades</h2>
        <div className="search-summary">
          <span>{total} encontradas</span>
          <span>{learnedCount} aprendidas</span>
        </div>
      </div>

      <form className="search-field" onSubmit={onSubmit}>
        <label htmlFor="search">
          <span>Buscar habilidade</span>
        </label>

        <div className="search-input-wrap">
          <input
            id="search"
            type="text"
            placeholder="Ex.: React, CSS, APIs..."
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />

          <button type="submit" className="search-button" aria-label="Pesquisar habilidade">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M10.5 4a6.5 6.5 0 1 0 4.03 11.6l4.44 4.43 1.41-1.41-4.43-4.44A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </form>
    </div>
  )
}
