import "./OrderFilter.css";

const filters = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "cooking", label: "Cooking" },
  { key: "delivered", label: "Delivered" },
];

// barra de filtros, c/ o nº de pedidos de cada estado
export default function OrderFilter({ orders, selected, onSelect }) {
  return (
    <div className="order-filter">
      {filters.map((filter) => {
        const count =
          filter.key === "all"
            ? orders.length
            : orders.filter((order) => order.status === filter.key).length;

        return (
          <button
            key={filter.key}
            type="button"
            className={selected === filter.key ? "filter-btn active" : "filter-btn"}
            onClick={() => onSelect(filter.key)}
          >
            {filter.label} <span className="filter-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
}