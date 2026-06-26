import "./Gym.css";
function Gym() {
  return (
    <>
      <section className="style_section">
        <div className="container">
          <div className="style_browse">
            <h1 className="style_title">BROWSE BY DRESS STYLE</h1>
            <div className="style_grid">
              <div className="style_card card_casual">
                <div className="card_content">
                  <h2>Casual</h2>
                </div>
                <div className="card_img">
                  <img src="./public/g1.png" alt="Casual" />
                </div>
              </div>

              <div className="style_card card_formal">
                <div className="card_content">
                  <h2>Formal</h2>
                </div>
                <div className="card_img">
                  <img src="./public/g2.png" alt="Formal" />
                </div>
              </div>

              <div className="style_card card_party">
                <div className="card_content">
                  <h2>Party</h2>
                </div>
                <div className="card_img">
                  <img src="./public/g3.png" alt="Party" />
                </div>
              </div>

              <div className="style_card card_gym">
                <div className="card_content">
                  <h2>Gym</h2>
                </div>
                <div className="card_img">
                  <img src="./public/g4.png" alt="Gym" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Gym;
