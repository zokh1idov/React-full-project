import Hero from "./Heros/Hero";
import Brand from "../Sections/Brands/Brand";
import Product from "../Sections/Products2/Product";
import Products2 from "../Sections/Products/Product";
import Coment from "../Sections/Coments/Coment";
import Gym from "./Gyms/Gym";


function Home() {
  return (
    <>
      <header>
        <Hero />
      </header>
      <main>
        <Brand />
        <Product />
        <Products2 />
        <Coment />
        <Gym />
      </main>
    </>
  );
}

export default Home;
