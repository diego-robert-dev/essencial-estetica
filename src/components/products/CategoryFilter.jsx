export default function CategoryFilter({ categorias = [], selected, onChange }) {
  return (
    <div className="category-filter" role="tablist" aria-label="Filtrar por categoría">
      <button
        role="tab"
        aria-selected={selected === 'todos'}
        className={['category-filter__tab', selected === 'todos' ? 'category-filter__tab--active' : ''].join(' ')}
        onClick={() => onChange('todos')}
      >
        Todos
      </button>
      {categorias.map((cat) => (
        <button
          key={cat.id}
          role="tab"
          aria-selected={selected === cat.id}
          className={['category-filter__tab', selected === cat.id ? 'category-filter__tab--active' : ''].join(' ')}
          onClick={() => onChange(cat.id)}
        >
          {cat.nombre}
        </button>
      ))}
    </div>
  )
}
