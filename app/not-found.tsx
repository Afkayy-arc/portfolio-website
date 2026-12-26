import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1>This page doesn’t exist.</h1>
      <p>The link may be old, or the address was typed by hand.</p>
      <Link href="/">Go to the homepage</Link>
    </main>
  );
}
