import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>TaskFlow</h1>
      <Link href="/projects">Открыть проекты</Link>
    </main>
  );
}
