import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbars from "./components/Navbar/Navbars";
import Footer from "./components/Footers/Footer";
import Home from "./pages/Home";
import ProductsDetails from "./pages/ProductsDetail/ProductsDetails";
import OnsaleDetails from "./pages/OnsaleDetail/OnsaleDetails";
import CategoryDetails from "./pages/CategoryDetail/CategoryDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbars />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/detail" element={<ProductsDetails/>} />
          <Route path="/details" element={<OnsaleDetails/>} />
          <Route path="/details3" element={<CategoryDetails/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
