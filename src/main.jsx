import { StrictMode, Suspense, lazy, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Importa Router
import "../src/index.css";
//import App from './components/App';
import WeDo from "./components/WeDo";
//import Diagrama from './components/Diagrama';
import DiagramaM from "./components/DiagramaM";
import Nav from "./components/Nav";
import Team from "./components/Team";
import Footer from "./components/Footer";
import Ask from "./components/Ask";
import Diagrama from "./components/Diagrama";
import Done from "./components/Done";
import "./i18n";
import App2 from "./components/App2";
import Reveal from "./components/Reveal";
import ScrollToTop from "./components/ScrollToTop";
import Mantenimiento from "./components/Mantenimiento";

// ⚠️ MODO MANTENIMIENTO: true = el sitio publicado muestra solo la pantalla de mantenimiento.
// Poné false y volvé a deployar para mostrar el sitio normal.
// En desarrollo local (npm run dev) siempre se ve el sitio completo.
const MANTENIMIENTO_EN_PRODUCCION = false;
const MANTENIMIENTO = MANTENIMIENTO_EN_PRODUCCION && import.meta.env.PROD;

// Rutas secundarias con code-splitting: no cargan hasta que se visitan
const Pricing = lazy(() => import("./components/Pricing"));
const Orion = lazy(() => import("./components/Orion"));
const Porfolio = lazy(() => import("./components/Porfolio"));

function RootApp() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1000);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (MANTENIMIENTO) {
    return (
      <StrictMode>
        <Mantenimiento />
      </StrictMode>
    );
  }

  return (
    <StrictMode>
      <Router>
        <ScrollToTop />
        {/* Envuelve todo en Router */}
        <div className="app-wrapper">
          <Routes>
            {/* Ruta principal (página de inicio) */}
            <Route
              path="/"
              element={
                <>
                  <Nav />
                  <App2 />
                  <Reveal variant="up">{isMobile ? <DiagramaM /> : <DiagramaM />}</Reveal>
                  <Reveal variant="left">
                    <Ask embedded />
                  </Reveal>
                  <Reveal variant="right">
                    <WeDo />
                  </Reveal>
                  <Reveal variant="up">
                    <Done />
                  </Reveal>
                  <Reveal triggerOnly>
                    <Team />
                  </Reveal>
                  <Reveal variant="zoom">
                    <Diagrama />
                  </Reveal>
                  <Footer />
                </>
              }
            />
            {/* Ruta para Orion */}
            <Route
              path="/orion"
              element={
                <Suspense fallback={null}>
                  <Orion />
                </Suspense>
              }
            />
            <Route path="/ask" element={<Ask />} />
            <Route
              path="/pricing"
              element={
                <Suspense fallback={null}>
                  <Pricing />
                </Suspense>
              }
            />
            <Route
              path="/porfolio"
              element={
                <Suspense fallback={null}>
                  <Porfolio />
                </Suspense>
              }
            />
          </Routes>
        </div>
      </Router>
    </StrictMode>
  );
}

createRoot(document.getElementById("root")).render(<RootApp />);
