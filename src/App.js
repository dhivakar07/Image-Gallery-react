import "./App.css";
import Category from "./components/Category";
import Navbar from "./components/Navbar";
import Gallery from "./components/Gallery";
import OurStory from "./components/OurStory";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Navbar></Navbar>
      <Category></Category>
      <Gallery></Gallery>
      <OurStory></OurStory>
      <Contact></Contact>
      <Footer></Footer>
    </>
  );
}

export default App;
