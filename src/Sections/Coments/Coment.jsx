import "./Coment.css";
function Coment() {
  return (
    <>
      <section class="testimonials-section">
        <div className="container">
          <div class="testimonials-header">
            <h2>OUR HAPPY CUSTOMERS</h2>
            <div class="carousel-nav">
              <button class="nav-btn" aria-label="Previous slide">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button class="nav-btn" aria-label="Next slide">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div class="testimonials-track">
            <div class="testimonial-card faded">
              <div class="stars">★★★★★</div>
              <div class="user-info">
                <h3>Sarah M.</h3>
                <span class="verified-badge"></span>
              </div>
              <p>
                "I'm blown away by the quality and style of the clothes I
                received from Shop.co. From casual wear to elegant dresses,
                every piece I've bought has exceeded my expectations."
              </p>
            </div>

            <div class="testimonial-card">
              <div class="stars">★★★★★</div>
              <div class="user-info">
                <h3>Sarah M.</h3>
                <span class="verified-badge"></span>
              </div>
              <p>
                "I'm blown away by the quality and style of the clothes I
                received from Shop.co. From casual wear to elegant dresses,
                every piece I've bought has exceeded my expectations."
              </p>
            </div>

            <div class="testimonial-card">
              <div class="stars">★★★★★</div>
              <div class="user-info">
                <h3>Alex K.</h3>
                <span class="verified-badge"></span>
              </div>
              <p>
                "Finding clothes that align with my personal style used to be a
                challenge until I discovered Shop.co. The range of options they
                offer is truly remarkable, catering to a variety of tastes and
                occasions."
              </p>
            </div>

            <div class="testimonial-card">
              <div class="stars">★★★★★</div>
              <div class="user-info">
                <h3>James L.</h3>
                <span class="verified-badge"></span>
              </div>
              <p>
                "As someone who's always on the lookout for unique fashion
                pieces, I'm thrilled to have stumbled upon Shop.co. The
                selection of clothes is not only diverse but also on-point with
                the latest trends."
              </p>
            </div>

            <div class="testimonial-card faded">
              <div class="stars">★★★★★</div>
              <div class="user-info">
                <h3>James L.</h3>
                <span class="verified-badge"></span>
              </div>
              <p>
                "As someone who's always on the lookout for unique fashion
                pieces, I'm thrilled to have stumbled upon Shop.co. The
                selection of clothes is not only diverse but also on-point with
                the latest trends."
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Coment;
