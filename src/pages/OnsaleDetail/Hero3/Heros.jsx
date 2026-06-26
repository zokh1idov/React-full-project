import "./Heros.css";

function Hero() {
  return (
    <>
      <div class="Hero">
        <div className="container">
          <aside class="filter-sidebar">
            <div class="filter-header">
              <h3>Filters</h3>
              <span>⚙</span>
            </div>

            <div class="filter-section">
              <ul>
                <li>
                  T-shirts <span>›</span>
                </li>
                <li>
                  Shorts <span>›</span>
                </li>
                <li>
                  Shirts <span>›</span>
                </li>
                <li>
                  Hoodie <span>›</span>
                </li>
                <li>
                  Jeans <span>›</span>
                </li>
              </ul>
            </div>

            <div class="filter-section">
              <div class="section-title">
                <h4>Price</h4>
                <span>⌃</span>
              </div>
              <input type="range" min="50" max="200" value="150"></input>
              <div class="price-values">
                <span>$50</span>
                <span>$200</span>
              </div>
            </div>

            <div class="filter-section">
              <div class="section-title">
                <h4>Colors</h4>
                <span>⌃</span>
              </div>
              <div class="colors">
                <span class="color green"></span>
                <span class="color red"></span>
                <span class="color yellow"></span>
                <span class="color orange"></span>
                <span class="color blue"></span>
                <span class="color darkblue"></span>
                <span class="color purple"></span>
                <span class="color pink"></span>
                <span class="color white"></span>
                <span class="color black active-color"></span>{" "}
              </div>
            </div>

            <div class="filter-section">
              <div class="section-title">
                <h4>Size</h4>
                <span>⌃</span>
              </div>
              <div class="sizes">
                <button>XX-Small</button>
                <button>X-Small</button>
                <button>Small</button>
                <button>Medium</button>
                <button class="active-size">Large</button>
                <button>X-Large</button>
                <button>XX-Large</button>
                <button>3X-Large</button>
                <button>4X-Large</button>
              </div>
            </div>

            <div class="filter-section">
              <div class="section-title">
                <h4>Dress Style</h4>
                <span>⌃</span>
              </div>
              <ul>
                <li>
                  Casual <span>›</span>
                </li>
                <li>
                  Formal <span>›</span>
                </li>
                <li>
                  Party <span>›</span>
                </li>
                <li>
                  Gym <span>›</span>
                </li>
              </ul>
            </div>

            <button class="apply-btn">Apply Filter</button>
          </aside>

          <main class="catalog-main">
            <div class="catalog-toolbar">
              <h2>Casual</h2>
              <div class="catalog-sort">
                <span>Showing 1-10 of 100 Products</span>
                <p>
                  Sort by: <strong>Most Popular ⌃</strong>
                </p>
              </div>
            </div>

            <div class="top-selling-cards">
              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/a1.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Gradient Graphic T-shirt</h3>
                <div class="top-selling-rating">
                  ★★★☆☆ <span>3.5/5</span>
                </div>
                <div class="top-selling-price">$145</div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/a2.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">
                  Polo with Tipping Details
                </h3>
                <div class="top-selling-rating">
                  ★★★★☆ <span>4.5/5</span>
                </div>
                <div class="top-selling-price">$180</div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/а3.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Black Striped T-shirt</h3>
                <div class="top-selling-rating">
                  ★★★★★ <span>5.0/5</span>
                </div>
                <div class="top-selling-price">
                  $120 <span>$150</span> <small>-20%</small>
                </div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/а4.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Skinny Fit Jeans</h3>
                <div class="top-selling-rating">
                  ★★★☆☆ <span>3.5/5</span>
                </div>
                <div class="top-selling-price">
                  $240 <span>$260</span> <small>-20%</small>
                </div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/a5.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Checkered Shirt</h3>
                <div class="top-selling-rating">
                  ★★★★☆ <span>4.5/5</span>
                </div>
                <div class="top-selling-price">$180</div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/а6.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Sleeve Striped T-shirt</h3>
                <div class="top-selling-rating">
                  ★★★★☆ <span>4.5/5</span>
                </div>
                <div class="top-selling-price">
                  $130 <span>$160</span> <small>-30%</small>
                </div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/а7.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Vertical Striped Shirt</h3>
                <div class="top-selling-rating">
                  ★★★★★ <span>5.0/5</span>
                </div>
                <div class="top-selling-price">
                  $212 <span>$232</span> <small>-20%</small>
                </div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/а8.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Courage Graphic T-shirt</h3>
                <div class="top-selling-rating">
                  ★★★★☆ <span>4.0/5</span>
                </div>
                <div class="top-selling-price">$145</div>
              </div>

              <div class="top-selling-card">
                <div class="top-selling-card-img">
                  <img src="./public/а9.png" alt="" />
                </div>
                <h3 class="top-selling-card-title">Loose Fit Bermuda Shorts</h3>
                <div class="top-selling-rating">
                  ★★★☆☆ <span>3.0/5</span>
                </div>
                <div class="top-selling-price">$80</div>
              </div>
            </div>

            <div class="pagination">
              <button class="page-btn">← Previous</button>
              <div class="pages">
                <span class="active-page">1</span>
                <span>2</span>
                <span>3</span>
                <span>...</span>
                <span>8</span>
                <span>9</span>
                <span>10</span>
              </div>
              <button class="page-btn">Next →</button>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default Hero;
