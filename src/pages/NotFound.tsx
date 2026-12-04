import { Link } from "react-router";

export function NotFound() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <Link to="/" className="text-primary underline">
        Back home
      </Link>
    </div>
  );
}
