import "./DishList.css";

// lista de pratos de 1 categoria
// - cliente: botões +/- (qndo recebe onAdd)
// - gestor: só consulta (s/ botões)
export default function DishList({ title, dishes, selected = [], onAdd, onRemove }) {
  return (
    <section className="dish-list">
      <h3>{title}</h3>

      {dishes.length === 0 && <p>No dishes in this category.</p>}

      <ul>
        {dishes.map((dish) => {
          // qntas vezes este prato foi escolhido
          const quantity = selected.filter((id) => id === dish.id).length;

          return (
            <li key={dish.id}>
              <span className="dish-name">{dish.name}</span>
              {dish.price && <span className="dish-price">{dish.price.toFixed(2)} €</span>}

              {/* os botões +/- só aparecem se a pág usar onAdd (cliente) */}
              {onAdd && (
                <div className="dish-quantity">
                  <button type="button" onClick={() => onRemove(dish.id)}>
                    −
                  </button>
                  <span>{quantity}</span>
                  <button type="button" onClick={() => onAdd(dish.id)}>
                    +
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}