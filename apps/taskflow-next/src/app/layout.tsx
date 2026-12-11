import Link from 'next/link';
import './global.css';
import {StoreProvider} from "@/components/store-provider";

export const metadata = {
  title: 'TaskFlow',
  description: 'Управление проектами и задачами',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>
        <StoreProvider>
          <div className="app-shell">
            <header className="app-shell__header">
              <nav className="app-shell__nav" aria-label="Основная навигация">
                <Link href="/" className="app-shell__brand"><span className="app-shell__mark" aria-hidden="true">TF</span>TaskFlow</Link>
                <Link href="/projects" className="app-shell__nav-link">Проекты</Link>
              </nav>
            </header>
            <main className="app-shell__main">{children}</main>
          </div>
        </StoreProvider>
      </body>
    </html>
  )
}
