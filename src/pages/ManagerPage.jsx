import { useState } from "react";
import "../components/auth/Auth.css";

export default function ManagerPage() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function addDish(event) {
    event.preventDefault();
    const form = event.target;
    setError("");
    setSuccess("");

    // recebemos os dados do form
    const formData = new FormData(form);

    // criar o objecto
    const dish = {
      category: formData.get("category"),
      name: formData.get("name").trim(),
      price: Number(formData.get("price")),
    };

    // pedido à api
    try {
      const response = await fetch("http://localhost:3000/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dish),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to add dish");
      }

      form.reset();
      setSuccess("Dish added to the menu! 🌱");
    } catch (error) {
      console.error(error.message);
      setError(error.message);
    }
  }

  return (
    <form className="auth-form" onSubmit={addDish}>
      <h2>Add menu item</h2>

      <div className="control-row">
        <div className="control">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" required>
            <option value="starter">Starters</option>
            <option value="main">Main courses</option>
            <option value="dessert">Desserts</option>
          </select>
        </div>

        <div className="control">
          <label htmlFor="name">Dish name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="e.g. Pumpkin and ginger soup"
            minLength={3}
            required
          />
        </div>

        <div className="control">
          <label htmlFor="price">Price (€)</label>
          <input
            id="price"
            type="number"
            name="price"
            placeholder="12.50"
            min="0.01"
            step="0.01"
            required
          />
        </div>

        {error && (
          <div className="control-error">
            <p>{error}</p>
          </div>
        )}
        {success && <p className="success-text">{success}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="button">
          Add dish
        </button>
      </div>
    </form>
  );
}