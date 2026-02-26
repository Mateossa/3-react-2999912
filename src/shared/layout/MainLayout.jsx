import { Outlet } from "react-router-dom";
import Navbar from "@/shared/layout/Navbar";
import heroBg from "@/assets/images/imagen-hero-freelancer.jpg"; // puedes cambiar la ruta

export default function MainLayout() {
  return (
    <div className="relative min-h-screen text-text-primary">
      {/* Fondo con imagen */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />    

      {/* Capa de overlay para mejorar contraste (muy importante) */}
      <div className="absolute inset-0 -z-10 bg-white/40" />

      {/* Navbar encima del fondo */}
      <header className="relative z-20">
          <Navbar variant="solid" />
      </header>

      {/* Contenido de las páginas */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}