import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <section>
      <h1>Проект не найден</h1>
      <Link href="/projects">Вернуться к проектам</Link>
    </section>
  );
}
