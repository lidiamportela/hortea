import { Link } from "react-router-dom";

export default function NotAuthorized() {
  return (
    <div>
      <h2>Not authorized 🚫</h2>
      <p>Your account does not have access to this page.</p>
      <p>
        Go back <Link to="/">home</Link>
      </p>
    </div>
  );
}