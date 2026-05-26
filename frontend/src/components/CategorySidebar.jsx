import { CATEGORIES } from '../utils/format';

export default function CategorySidebar({ selected, onSelect, categoryCounts = {} }) {
  return (
    <aside className="w-full lg:w-56 shrink-0">
      <h3 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">
        Shop by Category
      </h3>
      <ul className="space-y-1">
        {CATEGORIES.map((cat) => {
          const count = cat.name === 'All' ? null : categoryCounts[cat.name];
          const active = selected === cat.name;
          return (
            <li key={cat.name}>
              <button
                onClick={() => onSelect(cat.name)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'text-gray-700 hover:bg-orange-50 hover:text-orange-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{cat.icon}</span>
                  <span className="text-left">{cat.name}</span>
                </span>
                {count != null && (
                  <span className={`text-xs ${active ? 'text-orange-100' : 'text-gray-400'}`}>
                    {count}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
