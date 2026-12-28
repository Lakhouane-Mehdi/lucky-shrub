import Header from "./components/layout/Header";
import Nav from "./components/layout/Nav";
import Banner from "./components/sections/Banner";
import Services from "./components/sections/Services";
import Pricing from "./components/sections/Pricing";
import Nursery from "./components/sections/Nursery";
import Testimonials from "./components/sections/Testimonials";
import Faq from "./components/sections/Faq";
import ContactForm from "./components/sections/ContactForm";
import Footer from "./components/layout/Footer";
import { useScrollReveal } from "./hooks/useScrollReveal";
import "./styles/index.css";

export default function App() {
  useScrollReveal();

  return (
    <>
      <Header />
      <Nav />
      <main>
        <Banner />
        <Services />
        <Pricing />
        <Nursery />
        <Testimonials />
        <Faq />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
