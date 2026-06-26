import "./Product.css";
function Product() {
  return (
    <>
      <section class="arrivals">
        <div class="container">
          <h2>NEW ARRIVALS</h2>

          <div class="products">
            <div class="card">
              <div class="image-box">
                <img src="./public/s1.png" alt="" />
              </div>
              <h4>T-shirt with Tape Details</h4>

              <div class="rating">
                ★★★☆☆ <span>3.0/5</span>
              </div>

              <div class="price">$120</div>
            </div>

            <div class="card">
              <div class="image-box">
                <img src="./public/s2.png" alt="" />
              </div>
              <h4>Skinny Fit Jeans</h4>

              <div class="rating">
                <i class="fas fa-star"></i>
                ★★★★★ <span>5.0/5</span>
              </div>

              <div class="price">
                $240 <span>$260</span>
                <small>-20%</small>
              </div>
            </div>

            <div class="card">
              <div class="image-box">
                <img src="./public/ы3.png" alt="" />
              </div>
              <h4>Checkered Shirt</h4>

              <div class="rating">
                ★★★★☆ <span>4.0/5</span>
              </div>

              <div class="price">$180</div>
            </div>

            <div class="card">
              <div class="image-box">
                <img src="./public/s4.png" alt="" />
              </div>
              <h4>Sleeve Striped T-shirt</h4>

              <div class="rating">
                ★★★☆☆ <span>3.0/5</span>
              </div>

              <div class="price">
                $130 <span>$160</span>
                <small>-30%</small>
              </div>
            </div>
          </div>

          <button class="view-btn">View All</button>
        </div>
      </section>
    </>
  );
}

export default Product;
