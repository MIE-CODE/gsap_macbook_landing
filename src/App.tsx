import { ScrollTrigger } from "gsap/all";
import "./App.css";
import Hero from "./components/hero";
import Navbar from "./components/nav_bar";
import ProductViewer from "./components/three/product_viewer";
import gsap from "gsap";
import ShowCase from "./components/show-case";
gsap.registerPlugin(ScrollTrigger);
function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductViewer />
      <ShowCase />
    </main>
  );
}

export default App;
