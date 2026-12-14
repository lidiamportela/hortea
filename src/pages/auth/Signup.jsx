import { useState } from "react";
import "../../components/auth/Auth.css";

export default function Signup() {
    const [passMatch, setPassMatch] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function registUser(event) {
        event.preventDefault();
        const form = event.target;
        setError("");
        setSuccess("");

        //recebemos os dados do form
        const formData = new FormData(form);

        //fazemos as validações de frontend
        if (formData.get("password") !== formData.get("passwordConfirmation")) {
            setPassMatch(false);
            return;
        }

        setPassMatch(true);

        //enviamos para a api para registar no servidor
        //criar o objecto
        const user = {
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
        };

        //pedido à api
        try {
            const response = await fetch("http://localhost:3000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || "Sign up failed");
            }

            form.reset();
            setSuccess("Account created! You can now log in.");
        } catch (error) {
            console.error(error.message);
            setError(error.message);
        }
    }

    return (
        <form className="auth-form" onSubmit={registUser}>
            <h2>Sign up</h2>

            <div className="control-row">
                <div className="control">
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" name="name" required />
                </div>

                <div className="control">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" required />
                </div>

                <div className="control">
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" name="password" minLength={6} required />
                </div>

                <div className="control">
                    <label htmlFor="passwordConfirmation">Confirm password</label>
                    <input
                        id="passwordConfirmation"
                        type="password"
                        name="passwordConfirmation"
                        required
                    />
                </div>

                {!passMatch && (
                    <div className="control-error">
                        <p>The passwords do not match</p>
                    </div>
                )}

                <div className="control">
                    <input required id="terms" type="checkbox" name="terms" />
                    <label htmlFor="terms">I accept the terms and conditions</label>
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
                    Sign up
                </button>
            </div>
        </form>
    );
}