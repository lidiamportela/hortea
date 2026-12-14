import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <p>
      Lost? Go back <Link to="/">here</Link>
    </p>
  );
}