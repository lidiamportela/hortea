import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import DishList from "../components/DishList";
import OrderCard from "../components/OrderCard";
import OrderFilter from "../components/OrderFilter";

const categories = [
  { key: "starter", title: "Starters" },
  { key: "main", title: "Main courses" },
  { key: "dessert", title: "Desserts" },
];

export default function MenuPage() {
  const { user } = useAuth();

  const [menu, setMenu] = useState([]);
  const [selected, setSelected] = useState([]); // ids dos pratos escolhidos (um id repetido = 2 pratos iguais)
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [myOrders, setMyOrders] = useState([]);
  const [reload, setReload] = useState(0);

  const [statusFilter, setStatusFilter] = useState("all");

  // get: carrega o menu 1 só vez
  useEffect(() => {
    fetch("http://localhost:3000/menu")
      .then((response) => response.json())
      .then((resData) => {
        setMenu(resData.menu);
      })
      .catch((err) => console.error(err.message));
  }, []);

  // get: carrega os meus pedidos (de 5 em 5 seg's', e sp q 'reload' muda)
  useEffect(() => {
    function loadMyOrders() {
      fetch(`http://localhost:3000/orders?email=${encodeURIComponent(user.email)}`)
        .then((response) => response.json())
        .then((resData) => {
          setMyOrders(resData.orders);
        })
        .catch((err) => console.error(err.message));
    }

    loadMyOrders();
    const intervalId = setInterval(loadMyOrders, 5000);

    return () => clearInterval(intervalId);
  }, [user.email, reload]);


  // pratos q o cliente escolheu, c/ a qntidade de cada 1
  const chosenDishes = menu
    .filter((dish) => selected.includes(dish.id))
    .map((dish) => ({
      ...dish,
      quantity: selected.filter((id) => id === dish.id).length,
    }));

  // total dos pratos escolhidos
  let total = 0;
  chosenDishes.forEach((dish) => {
    total = total + (dish.price ?? 0) * dish.quantity;
  });

  // +: juntar mais 1 prato
  function addDish(id) {
    const updatedSelected = [...selected, id];
    setSelected(updatedSelected);
  }

  // -: tirar 1 prato (só 1 vez, mesmo q haja repetidos)
  function removeDish(id) {

    // se o prato não estava escolhido, não faz nada
    if (!selected.includes(id)) {
      return;
    }
    const index = selected.indexOf(id);
    const updatedSelected = selected.filter((dishId, i) => i !== index);
    setSelected(updatedSelected);
  }

  // post: criar o pedido
  async function handleOrder() {
    setSuccess("");
    setReload((prev) => prev + 1);

    if (selected.length === 0) {
      setError("Choose at least one dish.");
      return;
    }
    setError("");

    // enviamos o nome e a qntdade de cada prato escolhido
    const items = chosenDishes.map((dish) => ({
      name: dish.name,
      quantity: dish.quantity,
    }));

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
      setReload((prev) => prev + 1); // volta a carregar os meus pedidos
    } catch (err) {
      console.error(err.message);
      setError(err.message);
    }
  }

  // pedidos a mostrar, conforme o filtro escolhido
  const visibleOrders =
    statusFilter === "all"
      ? myOrders
      : myOrders.filter((order) => order.status === statusFilter);

  return (
    <div>
      {myOrders.length > 0 && (
        <section className="my-orders">
          <h2>My orders</h2>

          <OrderFilter orders={myOrders} selected={statusFilter} onSelect={setStatusFilter} />

          {visibleOrders.length === 0 && <p>No orders with this status.</p>}

          <ul className="order-list">
            {[...visibleOrders].reverse().map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </ul>
        </section>
      )}

      <h2>Menu</h2>

      {menu.length === 0 && <p>No dishes on the menu yet.</p>}

      {menu.length > 0 &&
        categories.map((category) => (
          <DishList
            key={category.key}
            title={category.title}
            dishes={menu.filter((dish) => dish.category === category.key)}
            selected={selected}
            onAdd={addDish}
            onRemove={removeDish}
          />
        ))}

      <p className="order-summary">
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