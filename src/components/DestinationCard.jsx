import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      <img
        src={destination.image}
        alt={destination.name}
        className="destination-image"
      />

      <div className="destination-content">
        <h2>{destination.name}</h2>
        <p>Country: {destination.country}</p>
        <p>Price: ₹{destination.price}</p>

        <Link to={`/destinations/${destination.id}`}>
          <button>View Details</button>
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;