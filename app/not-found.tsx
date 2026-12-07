import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section container not-found">
      <h1>Page not found</h1>
      <p className="lede">The page you are looking for has moved or does not exist.</p>
      <Link className="button button-primary" href="/">Go to the home page</Link>
    </div>
  );
}
