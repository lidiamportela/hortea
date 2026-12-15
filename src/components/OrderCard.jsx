import "./OrderCard.css";

const statusLabels = {
  pending: "Pending",
  cooking: "Cooking",
  delivered: "Delivered",
};

// cartão de 1 pedido. O que vier dentro da tag (children) aparece no fundo
export default function OrderCard({ order, children }) {
  return (
    <li className="order-card">
      <div className="order-header">
        <b>
          #{order.id} {order.customerName}
        </b>
        <span className={`order-status status-${order.status}`}>
          {statusLabels[order.status]}
        </span>
      </div>

      <ul className="order-items">
        {order.items.map((item) => (
          <li key={item.name}>
            {item.quantity}× {item.name}
          </li>
        ))}
      </ul>

      {children && <div className="order-actions">{children}</div>}
    </li>
  );
}