import { FaRegUserCircle } from "react-icons/fa";
import "./Navbars.css";
import { MdOutlineShoppingCart } from "react-icons/md";
import { Link } from "react-router-dom";
function Navbars() {
  return (
    <>
      <nav>
        <div className="container">
          <div className="nav-wrapper">
            <Link to={"/"} className="logo">
              SHOP.CO
            </Link>

            <ul className="links">
              <li>
                <Link to={"/detail"}>Shop</Link>
              </li>
              <li>
                <Link to={"/details"}>On Sale</Link>
              </li>
              <li>
                <Link to={"/details3"}>New Arrivals</Link>
              </li>
              <li>Brands</li>
            </ul>

            <input type="text" placeholder="Search for products..." />

            <div className="icons">
              <FaRegUserCircle />
              <MdOutlineShoppingCart />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbars;
