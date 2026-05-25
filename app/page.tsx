import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Numbers from "./components/Numbers";
import Partners from "./components/Partners";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Numbers />
        <Partners />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </>
  );
}