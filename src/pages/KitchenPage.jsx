import { useState, useEffect } from "react";
import OrderCard from "../components/OrderCard";

export default function KitchenPage() {
  const [orders, setOrders] = useState([]);

  // get: carrega os pedidos e volta a carregar de 5 em 5 seg's
  useEffect(() => {
    function loadOrders() {
      fetch("http://localhost:3000/orders")
        .then((response) => response.json())
        .then((resData) => {
          setOrders(resData.orders);
        })
        .catch((err) => console.error(err.message));
    }

    loadOrders(); // 1ª vez
    const intervalId = setInterval(loadOrders, 5000); // depois, de 5 em 5 seg's

    // limpeza: qndo a cozinha sai da pág., o timer pára
    return () => clearInterval(intervalId);
  }, []);

  // put: muda o estado de 1 pedido
  async function changeStatus(orderId, status) {
    try {
      const response = await fetch(`http://localhost:3000/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error("Failed to update the order");
      }

      // atualiza o estado do pedido também no ecrã
      const updatedOrders = orders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      );
      setOrders(updatedOrders);
    } catch (err) {
      console.error(err.message);
    }
  }

  const toPrepare = orders.filter((order) => order.status !== "delivered");
  const delivered = orders.filter((order) => order.status === "delivered");

  return (
    <div>
      <h2>Kitchen 👩‍🍳</h2>

      {toPrepare.length === 0 && <p>No orders to prepare.</p>}

      <ul className="order-list">
        {toPrepare.map((order) => (
          <OrderCard key={order.id} order={order}>
            <button
              className="button"
              disabled={order.status === "cooking"}
              onClick={() => changeStatus(order.id, "cooking")}
            >
              Cooking
            </button>
            <button className="button" onClick={() => changeStatus(order.id, "delivered")}>
              Delivered
            </button>
          </OrderCard>
        ))}
      </ul>

      <h2>Delivered</h2>

      {delivered.length === 0 && <p>No delivered orders yet.</p>}

      <ul className="order-list">
        {delivered.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ul>
    </div>
  );
}