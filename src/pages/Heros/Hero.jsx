import "./Hero.css"
function Hero() {
  return (
    <>
      <div className="hero">
        <div className="container">
          <div className="hero-wrapper">
            <div className="hero-left">
              <h1>
                FIND CLOTHES THAT MATCHES YOUR STYLE
              </h1>

              <p>
                Browse through our diverse range of meticulously crafted
                garments, designed to bring out your individuality and cater to
                your sense of style.
              </p>

              <button>Shop Now</button>

              <div className="stats">
                <div>
                  <h2>200+</h2>
                  <span>International Brands</span>
                </div>

                <div>
                  <h2>2,000+</h2>
                  <span>High-Quality Products</span>
                </div>

                <div>
                  <h2>30,000+</h2>
                  <span>Happy Customers</span>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <img src= "./public/hero.png" alt="" />
            </div>
          </div>
        </div>
      </div>
      ;
    </>
  );
}

export default Hero;
