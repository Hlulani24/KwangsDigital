import React, { useState } from "react";
import Splash, { shouldSplash } from "./components/Splash.jsx";
import { useScrollFX } from "./hooks/useScrollFX.js";
import { useRoute } from "./lib/router.js";
import { CONFIG_ERROR } from "./lib/supabase.js";
import ConfigError from "./components/ConfigError.jsx";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Work from "./pages/Work.jsx";
import About from "./pages/About.jsx";
import Book from "./pages/Book.jsx";
import Contact from "./pages/Contact.jsx";
import Admin from "./pages/Admin.jsx";

export default function App() {
  const { path, params } = useRoute();
  const [splash, setSplash] = useState(() => path !== "admin" && shouldSplash());
  const [ready, setReady] = useState(!splash);
  useScrollFX();
  if (CONFIG_ERROR) return <ConfigError message={CONFIG_ERROR} />;
  if (path === "admin") return <Admin />;

  const Page = { "": Home, services: Services, work: Work, about: About, book: Book, contact: Contact }[path] || Home;
  return (
    <div className="relative">
      {splash && <Splash onReady={() => setReady(true)} onDone={() => setSplash(false)} />}
      <div id="scroll-progress" aria-hidden="true" />
      {ready && (
        <>
          <NavBar path={path} />
          <Page params={params} />
          <Footer />
          <WhatsAppFloat />
        </>
      )}
    </div>
  );
}
