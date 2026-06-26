import "./Cards.css";

function Cards() {
  return (
    <>
      <section className="Vrad" >
        <div class="container">
          <div class="tabs-nav">
            <button class="tab-btn">Product Details</button>
            <button class="tab-btn">Rating & Reviews</button>
            <button class="tab-btn">FAQs</button>
          </div>

          <div class="reviews-header">
            <h2 class="title">
              All Reviews <span class="count">(451)</span>
            </h2>
            <div class="header-actions">
              <button class="icon-btn" aria-label="Filter">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.66663 4H13.3333M4.66663 8H11.3333M6.66663 12H9.33329"
                    stroke="black"
                    stroke-width="1.5"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
              <div class="select-wrapper">
                <select class="sort-select">
                  <option>Latest</option>
                  <option>Oldest</option>
                  <option>Highest Rating</option>
                </select>
              </div>
              <button class="btn-primary">Write a Review</button>
            </div>
          </div>

          <div class="reviews-grid">
            <div class="review-card">
              <div class="card-header">
                <div class="stars">★★★★★</div>
                <button class="more-btn">•••</button>
              </div>
              <div class="user-info">
                <span class="user-name">Samantha D.</span>
                <span class="verified-icon"></span>
              </div>
              <p class="review-text">
                "I absolutely love this t-shirt! The design is unique and the
                fabric feels so comfortable. As a fellow designer, I appreciate
                the attention to detail. It's become my favorite go-to shirt."
              </p>
              <p class="review-date">Posted on August 14, 2023</p>
            </div>

            <div class="review-card">
              <div class="card-header">
                <div class="stars">★★★★★</div>
                <button class="more-btn">•••</button>
              </div>
              <div class="user-info">
                <span class="user-name">Alex M.</span>
                <span class="verified-icon"></span>
              </div>
              <p class="review-text">
                "The t-shirt exceeded my expectations! The colors are vibrant
                and the print quality is top-notch. Being a UI/UX designer
                myself, I'm quite picky about aesthetics, and this t-shirt
                definitely gets a thumbs up from me."
              </p>
              <p class="review-date">Posted on August 15, 2023</p>
            </div>

            <div class="review-card">
              <div class="card-header">
                <div class="stars">★★★★★</div>
                <button class="more-btn">•••</button>
              </div>
              <div class="user-info">
                <span class="user-name">Ethan R.</span>
                <span class="verified-icon"></span>
              </div>
              <p class="review-text">
                "This t-shirt is a must-have for anyone who appreciates good
                design. The minimalistic yet stylish pattern caught my eye, and
                the fit is perfect. I can see the designer's touch in every
                aspect of this shirt."
              </p>
              <p class="review-date">Posted on August 16, 2023</p>
            </div>

            <div class="review-card">
              <div class="card-header">
                <div class="stars">★★★★★</div>
                <button class="more-btn">•••</button>
              </div>
              <div class="user-info">
                <span class="user-name">Olivia P.</span>
                <span class="verified-icon"></span>
              </div>
              <p class="review-text">
                "As a UI/UX enthusiast, I value simplicity and functionality.
                This t-shirt not only represents those principles but also feels
                great to wear. It's evident that the designer poured their
                creativity into making this t-shirt stand out."
              </p>
              <p class="review-date">Posted on August 17, 2023</p>
            </div>

            <div class="review-card">
              <div class="card-header">
                <div class="stars">★★★★★</div>
                <button class="more-btn">•••</button>
              </div>
              <div class="user-info">
                <span class="user-name">Liam K.</span>
                <span class="verified-icon"></span>
              </div>
              <p class="review-text">
                "This t-shirt is a fusion of comfort and creativity. The fabric
                is soft, and the design speaks volumes about the designer's
                skill. It's like wearing a piece of art that reflects my passion
                for both design and fashion."
              </p>
              <p class="review-date">Posted on August 18, 2023</p>
            </div>

            <div class="review-card">
              <div class="card-header">
                <div class="stars">★★★★★</div>
                <button class="more-btn">•••</button>
              </div>
              <div class="user-info">
                <span class="user-name">Ava H.</span>
                <span class="verified-icon"></span>
              </div>
              <p class="review-text">
                "I'm not just wearing a t-shirt; I'm wearing a piece of design
                philosophy. The intricate details and thoughtful layout of the
                design make this shirt a conversation starter."
              </p>
              <p class="review-date">Posted on August 19, 2023</p>
            </div>
          </div>

          <div class="load-more-container">
            <button class="btn-secondary">Load More Reviews</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cards;
