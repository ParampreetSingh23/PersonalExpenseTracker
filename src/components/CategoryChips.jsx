import { memo } from 'react'

const CategoryChips = memo(({ categories, selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const active = selected === cat.id
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelect(cat.id)}
            className={`rounded-full px-3 py-2 text-sm font-medium transition ${
              active ? 'chip-active' : 'chip'
            }`}
          >
            <span className="mr-1">{cat.emoji}</span>
            {cat.label}
          </button>
        )
      })}
    </div>
  )
})

export default CategoryChips
