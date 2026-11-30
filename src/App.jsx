import React from "react";
import Navbar from "./components/navbar";
import Home from "./components/Home";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackgroundFX from "./components/BackgroundFX";
import ScrollToTop from "./components/ScrollToTop";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import { ThemeProvider } from "./context/ThemeProvider";
import { ToastProvider } from "./ui/Toast";

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Preloader />
        <CustomCursor />
        <BackgroundFX />
        <ScrollToTop />
        <Navbar />

        <main>
          <Home />
          <About />
          <Portfolio />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
