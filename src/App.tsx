import { ScrollTrigger } from "gsap/all";
import "./App.css";
import Hero from "./components/hero";
import Navbar from "./components/nav_bar";
import ProductViewer from "./components/three/product_viewer";
import gsap from "gsap";
gsap.registerPlugin(ScrollTrigger);
function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductViewer />
      <p className="bg-red-800">Hello world!</p>
    </main>
  );
}

export default App;
