import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "../../components/auth/Auth.css";


export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const { email, password } = Object.fromEntries(formData.entries());

    const loggedUser = await login({ email, password });

 if (loggedUser) {
      if (loggedUser.role === "manager") {
        navigate("/manager");
      } else if (loggedUser.role === "kitchen") {
        navigate("/kitchen");
      } else {
        navigate("/menu");
      }
    } else {
      alert("Invalid email or password!");
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Log in</h2>
      <div className="control-row">
        <div className="control">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" required />
        </div>
        <div className="control">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" required />
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="button">Log in</button>
      </div>
    </form>
  );
}