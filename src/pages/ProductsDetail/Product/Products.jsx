import "./Products.css";
function Products() {
  return (
    <>
      <section class="top-selling">
        <div class="container">
          <h2 class="top-selling-title">YOU MIGHT ALSO LIKE</h2>

          <div class="top-selling-cards">
            <div class="top-selling-card">
              <div class="top-selling-card-img">
                <img src="./public/g1.png" alt="" />
              </div>

              <h3 class="top-selling-card-title">Vertical Striped Shirt</h3>

              <div class="top-selling-rating">
                ★★★★★ <span>5.0/5</span>
              </div>

              <div class="top-selling-price">
                $212
                <span>$232</span>
                <small>-20%</small>
              </div>
            </div>

            <div class="top-selling-card">
              <div class="top-selling-card-img">
                <img src="./public/g2.png" alt="" />
              </div>

              <h3 class="top-selling-card-title">Courage Graphic T-shirt</h3>

              <div class="top-selling-rating">
                ★★★★☆ <span>4.0/5</span>
              </div>

              <div class="top-selling-price">$145</div>
            </div>

            <div class="top-selling-card">
              <div class="top-selling-card-img">
                <img src="./public/g3.png" alt="" />
              </div>

              <h3 class="top-selling-card-title">Loose Fit Bermuda Shorts</h3>

              <div class="top-selling-rating">
                ★★★☆☆ <span>3.0/5</span>
              </div>

              <div class="top-selling-price">$80</div>
            </div>

            <div class="top-selling-card">
              <div class="top-selling-card-img">
                <img src="./public/g4.png" alt="" />
              </div>

              <h3 class="top-selling-card-title">Faded Skinny Jeans</h3>

              <div class="top-selling-rating">
                ★★★★☆ <span>4.5/5</span>
              </div>

              <div class="top-selling-price">$210</div>
            </div>
          </div>

          <button class="top-selling-btn">View All</button>
        </div>
      </section>
    </>
  );
}

export default Products;
