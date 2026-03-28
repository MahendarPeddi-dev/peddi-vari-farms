import { CATEGORIES, CAT_ICONS } from "../data/products";

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="filter-bar">
      {CATEGORIES.map((c) => (
        <button
          key={c}
          className={`filter-pill${active === c ? " active" : ""}`}
          onClick={() => onChange(c)}
        >
          {CAT_ICONS[c]} {c}
        </button>
      ))}
    </div>
  );
}
