import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 font-bold text-xl border-b">Ceagro Painel</div>

        <nav className="p-4 space-y-3">
          <Link to="/" className="block p-2 rounded hover:bg-gray-100">
            Dashboard
          </Link>

          <Link to="/scanners" className="block p-2 rounded hover:bg-gray-100">
            Scanners
          </Link>

          <Link to="/new" className="block p-2 rounded hover:bg-gray-100">
            Novo Scanner
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  );
}
