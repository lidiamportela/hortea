import "./Homepage.css";

const steps = [
  { id: 1, icon: "🥗", text: "1. Choose your menu" },
  { id: 2, icon: "👩‍🍳", text: "2. The kitchen prepares your order" },
  { id: 3, icon: "🍽️", text: "3. Your dish arrives at the table" },
];

export default function Homepage() {
  return (
    <div>
      <h1>Hortea 🌱</h1>
      <p className="slogan">From order to plate, 100% plant-based.</p>

      <div className="steps">
        {steps.map((step) => (
          <div key={step.id} className="step">
            <span>{step.icon}</span>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}