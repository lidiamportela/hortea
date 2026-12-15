import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import DishList from "../components/DishList";

const categories = [
  { key: "starter", title: "Starters" },
  { key: "main", title: "Main courses" },
  { key: "dessert", title: "Desserts" },
];

export default function MenuPage() {
  const { user } = useAuth();

  const [menu, setMenu] = useState([]);
  const [selected, setSelected] = useState([]); // ids dos pratos escolhidos
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // get: carrega o menu uma só vez
  useEffect(() => {
    fetch("http://localhost:3000/menu")
      .then((response) => response.json())
      .then((resData) => {
        setMenu(resData.menu);
      })
      .catch((err) => console.error(err.message));
  }, []);

  // pratos q o cliente escolheu 
  const chosenDishes = menu.filter((dish) => selected.includes(dish.id));

  // total dos pratos escolhidos
  let total = 0;
  chosenDishes.forEach((dish) => {
    total = total + (dish.price ?? 0);
  });

  // escolher/tirar 1 prato
  function handleToggle(id) {
    // se o prato já estava escolhido, tiramos da lista
    if (selected.includes(id)) {
      const updatedSelected = selected.filter((dishId) => dishId !== id);
      setSelected(updatedSelected);
      return;
    }

    // senão, juntamo-lo à lista
    const updatedSelected = [...selected, id];
    setSelected(updatedSelected);
  }

  // POST: criar o pedido
  async function handleOrder() {
    setSuccess("");

    if (selected.length === 0) {
      setError("Choose at least one dish.");
      return;
    }
    setError("");

    // só enviamos os nomes dos pratos escolhidos
    const items = chosenDishes.map((dish) => dish.name);

    try {
      const response = await fetch("http://localhost:3000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: user.name,
          customerEmail: user.email,
          items,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to send the order");
      }

      setSelected([]);
      setSuccess("Order sent to the kitchen! 👩‍🍳");
    } catch (err) {
      console.error(err.message);
      setError(err.message);
    }
  }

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

      {error && <p className="control-error">{error}</p>}
      {success && <p className="success-text">{success}</p>}

      <button className="button" onClick={handleOrder}>
        Place order
      </button>
    </div>
  );
}