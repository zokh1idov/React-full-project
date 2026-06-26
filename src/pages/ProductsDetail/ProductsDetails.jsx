import Cards from "./Card/Cards.jsx";
import Heros from "./Hero2/Heros.jsx";
import Products from "./Product/Products.jsx";

function ProductsDetails() {
  return (
    <>
      <header>
        <Heros/>
      </header>
      <main>
        <Products />
        <Cards />
      </main>
    </>
  );
}

export default ProductsDetails;
