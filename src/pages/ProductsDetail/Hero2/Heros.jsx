import "./Heros.css";

function Heros() {
  return (
    <>
      <div className="hero">
        <div class="container">
          <div class="hero-links">
            Home &gt; Shop &gt; Men &gt; <span>T-shirts</span>
          </div>

          <div class="hero-layout">
            <div class="thumbnails">
              <div class="thumb active"><img src="./public/с1.png" alt="" /></div>
              <div class="thumb"><img src="./public/с2.png" alt="" /></div>
              <div class="thumb"><img src="./public/с3.png" alt="" /></div>
            </div>

            <div class="main-image">
                <img src="./public/с4.png" alt="" />
            </div>

            <div class="product-details">
              <h1 class="title">One Life Graphic T-shirt</h1>

              <div class="rating-container">
                <div class="stars">★★★★★</div>
                <div class="rating-text">
                  4.5/<span>5</span>
                </div>
              </div>

              <div class="price-container">
                <span class="current-price">$260</span>
                <span class="original-price">$300</span>
                <span class="discount">-40%</span>
              </div>

              <p class="description">
                This graphic t-shirt which is perfect for any occasion. Crafted
                from a soft and breathable fabric, it offers superior comfort
                and style.
              </p>

              <div class="colors-container">
                <div class="section-title">Select Colors</div>
                <div class="color-options">
                  <div class="color-circle color-1 active"></div>
                  <div class="color-circle color-2"></div>
                  <div class="color-circle color-3"></div>
                </div>
              </div>

              <div class="sizes-container">
                <div class="section-title">Choose Size</div>
                <div class="size-options">
                  <button class="size-btn">Small</button>
                  <button class="size-btn">Medium</button>
                  <button class="size-btn active">Large</button>
                  <button class="size-btn">X-Large</button>
                </div>
              </div>

              <div class="actions">
                <div class="quantity-selector">
                  <button class="qty-btn">—</button>
                  <span class="qty-number">1</span>
                  <button class="qty-btn">+</button>
                </div>
                <button class="add-to-cart">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Heros;
