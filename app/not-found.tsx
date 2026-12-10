import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="hero">
      <p className="eyebrow">404</p>
      <h1>There is no page at this address.</h1>
      <p className="lead">
        The project may have been renamed. <Link href="/">All projects are listed on the first page.</Link>
      </p>
    </section>
  );
}
