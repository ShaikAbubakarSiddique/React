import tokyoImage from "../assets/tokyo.jpeg";

function About() {
  return (
    <section
      className="about-hero"
      style={{
        backgroundImage: `url(${tokyoImage})`,
      }}
    >
      <div className="about-content">
        <h1>About TourTrip</h1>
        <p>
          TravelGo helps travelers discover amazing destinations.
        </p>
      </div>
    </section>
  );
}

export default About;