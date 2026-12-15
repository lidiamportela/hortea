import "./DishList.css";

// lista de pratos de 1 categoria - c/ checkbox 
export default function DishList({ title, dishes, selected, onToggle }) {
  return (
    <section className="dish-list">
      <h3>{title}</h3>

      {dishes.length === 0 && <p>No dishes in this category.</p>}

      <ul>
        {dishes.map((dish) => (
          <li key={dish.id}>
            <label>
              <input
                type="checkbox"
                checked={selected.includes(dish.id)}
                onChange={() => onToggle(dish.id)}
              />
              <span className="dish-name">{dish.name}</span>
              {dish.price && <span className="dish-price">{dish.price.toFixed(2)} €</span>}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
