import { useState, useEffect } from "react";
import DishList from "../components/DishList";

const categories = [
  { key: "starter", title: "Starters" },
  { key: "main", title: "Main courses" },
  { key: "dessert", title: "Desserts" },
];

export default function MenuPage() {
  const [menu, setMenu] = useState([]);
  const [selected, setSelected] = useState([]); // ids dos pratos escolhidos

  // GET: carrega o menu 1 só vez
  useEffect(() => {
    fetch("http://localhost:3000/menu")
      .then((response) => response.json())
      .then((resData) => {
        setMenu(resData.menu);
      })
      .catch((err) => console.error(err.message));
  }, []);

  // escolher/tirar 1 prato
  function handleToggle(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  // total dos pratos escolhidos
  const total = menu
    .filter((dish) => selected.includes(dish.id))
    .reduce((sum, dish) => sum + (dish.price ?? 0), 0);

  return (
    <div>
      <h2>Menu</h2>

      {menu.length === 0 && <p>No dishes on the menu yet.</p>}

      {menu.length > 0 &&
        categories.map((category) => (
          <DishList
            key={category.key}
            title={category.title}
            dishes={menu.filter((dish) => dish.category === category.key)}
            selected={selected}
            onToggle={handleToggle}
          />
        ))}

      <p>
        Selected: {selected.length} · Total: {total.toFixed(2)} €
      </p>
    </div>
  );
}