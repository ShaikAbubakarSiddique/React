import { Link } from "react-router-dom";
import goaImage from "../assets/goa.jpeg";

function Home() {
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: ` url(${goaImage})`,
        }}
      >
        <div className="hero-content">
          <h1>Explore The World</h1>

          <p>
            Find amazing destinations, affordable packages and unforgettable
            experiences.
          </p>

          <Link to="/destinations">
            <button>Start Your Journey</button>
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Beach Tours</h3>
          <p>Relax by beautiful beaches.</p>
        </div>

        <div className="feature-card">
          <h3>Mountain Trips</h3>
          <p>Enjoy breathtaking mountain views.</p>
        </div>

        <div className="feature-card">
          <h3>City Adventures</h3>
          <p>Explore famous cities.</p>
        </div>
      </section>
    </>
  );
}

export default Home;