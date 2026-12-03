import React from "react";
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
  if (CONFIG_ERROR) return <ConfigError message={CONFIG_ERROR} />;
  if (path === "admin") return <Admin />;

  const Page = { "": Home, services: Services, work: Work, about: About, book: Book, contact: Contact }[path] || Home;
  return (
    <div className="relative">
      <NavBar path={path} />
      <Page params={params} />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
